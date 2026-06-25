import { Request } from 'express';

export interface AuthPayload {
  userId: string;
  email: string;
}

export interface AuthRequest extends Request {
  user?: AuthPayload;
}

export interface StudyRequest {
  content: string;
  mode: 'explain' | 'quiz' | 'flashcards';
  level: 'beginner' | 'intermediate' | 'expert';
}

export interface StudySession {
  userId: string;
  title: string;
  content: string;
  explanation?: string;
  quiz?: QuizQuestion[];
  flashcards?: FlashCard[];
  createdAt: Date;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface FlashCard {
  front: string;
  back: string;
}
