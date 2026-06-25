import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client';
import { StudyResult } from '../types';
import Explanation from '../components/Explanation';
import Quiz from '../components/Quiz';
import Flashcards from '../components/Flashcards';

const LEVELS = [
  { value: 'beginner', label: 'Beginner', desc: 'Explain like I am 5' },
  { value: 'intermediate', label: 'Intermediate', desc: 'Explain like a student' },
  { value: 'expert', label: 'Expert', desc: 'Explain like a peer' },
];

const MODES = [
  { value: 'all', label: 'All', icon: '📚' },
  { value: 'explain', label: 'Explain', icon: '📖' },
  { value: 'quiz', label: 'Quiz', icon: '📝' },
  { value: 'flashcards', label: 'Flashcards', icon: '🔖' },
];

export default function Study() {
  const { id } = useParams();
  const [content, setContent] = useState('');
  const [mode, setMode] = useState('all');
  const [level, setLevel] = useState('intermediate');
  const [result, setResult] = useState<StudyResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'explanation' | 'quiz' | 'flashcards'>('explanation');

  const handleSubmit = async () => {
    if (content.trim().length < 10) { setError('Please enter at least 10 characters'); return; }
    setError('');
    setLoading(true);
    try {
      const data = await api.study.process(content, mode, level);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Processing failed');
    } finally {
      setLoading(false);
    }
  };

  const hasExplanation = result?.explanation;
  const hasQuiz = result?.quiz && result.quiz.length > 0;
  const hasFlashcards = result?.flashcards && result.flashcards.length > 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-6">🧠 Study Assistant</h1>
      <div className="bg-[#131c31] border border-[#1e293b] rounded-2xl p-6 space-y-5">
        <div>
          <label className="block text-sm text-[#94a3b8] mb-2">Paste your study content</label>
          <textarea value={content} onChange={e => setContent(e.target.value)}
            placeholder="Paste lecture notes, textbook paragraphs, research paper excerpts, or any content you want to study..."
            className="w-full h-40 bg-[#0b1120] border border-[#1e293b] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#6366f1] resize-y transition-colors"
            maxLength={10000} />
          <div className="text-right text-xs text-[#64748b] mt-1">{content.length}/10000</div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-[#94a3b8] mb-2">Difficulty Level</label>
            <div className="flex gap-2">
              {LEVELS.map((l) => (
                <button key={l.value} onClick={() => setLevel(l.value)}
                  className={`flex-1 text-xs px-3 py-2 rounded-lg border transition-colors ${
                    level === l.value ? 'bg-[#6366f1]/20 border-[#6366f1] text-white' : 'border-[#1e293b] text-[#94a3b8] hover:border-[#334155]'
                  }`}
                  title={l.desc}>{l.label}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm text-[#94a3b8] mb-2">Mode</label>
            <div className="flex gap-2">
              {MODES.map((m) => (
                <button key={m.value} onClick={() => setMode(m.value)}
                  className={`flex-1 text-xs px-3 py-2 rounded-lg border transition-colors ${
                    mode === m.value ? 'bg-[#6366f1]/20 border-[#6366f1] text-white' : 'border-[#1e293b] text-[#94a3b8] hover:border-[#334155]'
                  }`}>
                  {m.icon} {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg">{error}</div>}
        <button onClick={handleSubmit} disabled={loading}
          className="w-full bg-[#6366f1] hover:bg-[#4f46e5] text-white font-medium py-3 rounded-xl transition-colors disabled:opacity-50 text-sm">
          {loading ? '🤔 Analyzing your content...' : '🚀 Study Now'}
        </button>
      </div>
      {result && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-white mb-4">{result.title}</h2>
          {(hasExplanation && hasQuiz) || (hasExplanation && hasFlashcards) || (hasQuiz && hasFlashcards) ? (
            <div className="flex gap-1 mb-4 bg-[#131c31] rounded-xl p-1 border border-[#1e293b] w-fit">
              {hasExplanation && (
                <button onClick={() => setActiveTab('explanation')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'explanation' ? 'bg-[#6366f1] text-white' : 'text-[#94a3b8] hover:text-white'
                  }`}>📖 Explanation</button>
              )}
              {hasQuiz && (
                <button onClick={() => setActiveTab('quiz')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'quiz' ? 'bg-[#6366f1] text-white' : 'text-[#94a3b8] hover:text-white'
                  }`}>📝 Quiz</button>
              )}
              {hasFlashcards && (
                <button onClick={() => setActiveTab('flashcards')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'flashcards' ? 'bg-[#6366f1] text-white' : 'text-[#94a3b8] hover:text-white'
                  }`}>🔖 Flashcards</button>
              )}
            </div>
          ) : null}
          {activeTab === 'explanation' && hasExplanation && <Explanation text={result.explanation!} />}
          {activeTab === 'quiz' && hasQuiz && <Quiz questions={result.quiz!} />}
          {activeTab === 'flashcards' && hasFlashcards && <Flashcards cards={result.flashcards!} />}
        </div>
      )}
    </div>
  );
}
