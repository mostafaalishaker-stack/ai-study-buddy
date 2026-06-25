import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import rateLimit from 'express-rate-limit';
import { authenticate, AuthRequest } from '../middleware/auth';
import Session from '../models/Session';
import { explainContent, generateQuiz, generateFlashcards } from '../utils/openai';

const router = Router();

const studyLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { error: 'Too many requests. Please wait a moment.' },
});

router.post('/process', authenticate, studyLimiter, [
  body('content').isString().isLength({ min: 10, max: 10000 }),
  body('mode').isIn(['explain', 'quiz', 'flashcards', 'all']),
  body('level').isIn(['beginner', 'intermediate', 'expert']),
], async (req: AuthRequest, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }

  try {
    const { content, mode, level } = req.body;
    const title = content.split('\n')[0].slice(0, 60).trim() || 'Untitled';
    const result: any = { title, content };

    if (mode === 'explain' || mode === 'all') {
      result.explanation = await explainContent(content, level);
    }
    if (mode === 'quiz' || mode === 'all') {
      result.quiz = await generateQuiz(content, level);
    }
    if (mode === 'flashcards' || mode === 'all') {
      result.flashcards = await generateFlashcards(content, level);
    }

    const session = await Session.create({
      userId: req.user!.userId,
      title: result.title,
      content,
      explanation: result.explanation || '',
      quiz: result.quiz || [],
      flashcards: result.flashcards || [],
    });

    result.id = session._id;
    res.json(result);
  } catch (err: any) {
    console.error('Study processing error:', err.message);
    res.status(500).json({ error: 'Failed to process study content. Please try again.' });
  }
});

router.get('/sessions', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const sessions = await Session.find({ userId: req.user!.userId })
      .select('title createdAt')
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(sessions);
  } catch {
    res.status(500).json({ error: 'Failed to fetch sessions' });
  }
});

router.get('/sessions/:id', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const session = await Session.findOne({ _id: req.params.id, userId: req.user!.userId });
    if (!session) {
      res.status(404).json({ error: 'Session not found' });
      return;
    }
    res.json(session);
  } catch {
    res.status(500).json({ error: 'Failed to fetch session' });
  }
});

router.delete('/sessions/:id', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await Session.deleteOne({ _id: req.params.id, userId: req.user!.userId });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete session' });
  }
});

export default router;
