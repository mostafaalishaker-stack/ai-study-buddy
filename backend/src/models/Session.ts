import mongoose, { Schema, Document } from 'mongoose';

export interface IFlashCard {
  front: string;
  back: string;
}

export interface IQuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ISession extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  content: string;
  explanation: string;
  quiz: IQuizQuestion[];
  flashcards: IFlashCard[];
  createdAt: Date;
}

const FlashCardSchema = new Schema<IFlashCard>({
  front: { type: String, required: true },
  back: { type: String, required: true },
}, { _id: false });

const QuizQuestionSchema = new Schema<IQuizQuestion>({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true },
  explanation: { type: String, required: true },
}, { _id: false });

const SessionSchema = new Schema<ISession>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  explanation: { type: String, default: '' },
  quiz: [QuizQuestionSchema],
  flashcards: [FlashCardSchema],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<ISession>('Session', SessionSchema);
