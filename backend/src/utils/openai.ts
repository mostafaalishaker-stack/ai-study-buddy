import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const LEVEL_MAP: Record<string, string> = {
  beginner: 'Explain like I am 5 years old. Use very simple language and analogies.',
  intermediate: 'Explain like I am a university student. Use appropriate technical terms but clarify them.',
  expert: 'Explain like I am a fellow expert. Use precise technical terminology and assume deep knowledge.',
};

export async function explainContent(content: string, level: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are a patient and knowledgeable tutor. ${LEVEL_MAP[level] || LEVEL_MAP.intermediate}
        Structure your response with:
        1. A brief summary (2-3 sentences)
        2. Key concepts broken down
        3. Examples where helpful
        4. A simple analogy if applicable`,
      },
      { role: 'user', content: `Please explain this content:\n\n${content}` },
    ],
    temperature: 0.7,
    max_tokens: 2048,
  });

  return response.choices[0]?.message?.content || 'Unable to generate explanation.';
}

export async function generateQuiz(content: string, level: string): Promise<any[]> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are an expert quiz maker. ${LEVEL_MAP[level] || LEVEL_MAP.intermediate}
        Generate exactly 5 multiple-choice questions based on the content provided.
        Return valid JSON array ONLY (no markdown, no backticks):
        [{ "question": "...", "options": ["A", "B", "C", "D"], "correctAnswer": 0, "explanation": "..." }]`,
      },
      { role: 'user', content: `Generate quiz from:\n\n${content}` },
    ],
    temperature: 0.7,
    max_tokens: 2048,
  });

  const text = response.choices[0]?.message?.content || '[]';
  try {
    return JSON.parse(text.replace(/```json|```/g, '').trim());
  } catch {
    return [];
  }
}

export async function generateFlashcards(content: string, level: string): Promise<any[]> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are an expert at creating study flashcards. ${LEVEL_MAP[level] || LEVEL_MAP.intermediate}
        Generate exactly 8 flashcards (front: question/term, back: answer/definition) from the content.
        Return valid JSON array ONLY (no markdown, no backticks):
        [{ "front": "...", "back": "..." }]`,
      },
      { role: 'user', content: `Create flashcards from:\n\n${content}` },
    ],
    temperature: 0.7,
    max_tokens: 2048,
  });

  const text = response.choices[0]?.message?.content || '[]';
  try {
    return JSON.parse(text.replace(/```json|```/g, '').trim());
  } catch {
    return [];
  }
}
