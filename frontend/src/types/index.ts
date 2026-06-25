export interface User { id: string; email: string; name: string; }

export interface AuthState {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface StudyResult {
  id: string;
  title: string;
  content: string;
  explanation?: string;
  quiz?: QuizQuestion[];
  flashcards?: FlashCard[];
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

export interface SessionSummary {
  _id: string;
  title: string;
  createdAt: string;
}
