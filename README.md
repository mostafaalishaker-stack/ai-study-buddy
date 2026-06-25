# AI Study Buddy 🧠

An AI-powered study tool that helps students understand complex topics instantly. Paste any content — lecture notes, textbook paragraphs, research papers — and get clear explanations, practice quizzes, and study flashcards.

## Features

- **📖 Smart Explanations** — AI breaks down content with simple language, examples, and analogies
- **📝 Quiz Generator** — Creates multiple-choice questions to test understanding
- **🔖 Flashcards** — Generates study flashcards for active recall practice
- **🎚️ Difficulty Levels** — Choose Beginner, Intermediate, or Expert to match your knowledge

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, TypeScript, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB (Mongoose) |
| AI | OpenAI GPT-4o |
| Auth | JWT |

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and OpenAI API key
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/study/process` | Process study content (explain, quiz, flashcards) |
| GET | `/api/study/sessions` | List study history |
| GET | `/api/study/sessions/:id` | Get session details |
| DELETE | `/api/study/sessions/:id` | Delete a session |
