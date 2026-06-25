import { Link } from 'react-router-dom';

const features = [
  { icon: '📖', title: 'Explain Anything', desc: 'Paste complex text and get simple, clear explanations at your level.', color: '#6366f1' },
  { icon: '📝', title: 'Generate Quizzes', desc: 'Test your knowledge with AI-generated multiple-choice questions.', color: '#06b6d4' },
  { icon: '🔖', title: 'Create Flashcards', desc: 'Turn any content into study flashcards for active recall.', color: '#ec4899' },
  { icon: '🎚️', title: 'Difficulty Levels', desc: 'Beginner, intermediate, or expert — AI adapts to your level.', color: '#f59e0b' },
];

export default function Dashboard() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-3">Welcome to Study Buddy 🧠</h1>
        <p className="text-lg text-[#94a3b8]">Your AI-powered study companion. Paste anything and learn it instantly.</p>
        <Link to="/study"
          className="inline-block mt-6 bg-[#6366f1] hover:bg-[#4f46e5] text-white font-medium px-6 py-3 rounded-xl transition-colors">
          Start Studying →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {features.map((f) => (
          <div key={f.title} className="bg-[#131c31] border border-[#1e293b] rounded-xl p-6 hover:border-[#6366f1]/30 transition-colors">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
            <p className="text-sm text-[#94a3b8]">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
