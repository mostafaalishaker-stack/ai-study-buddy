import { useState } from 'react';
import { QuizQuestion } from '../types';

export default function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = Object.entries(answers).filter(([qIdx, ans]) => questions[Number(qIdx)]?.correctAnswer === ans).length;

  return (
    <div className="bg-[#131c31] border border-[#1e293b] rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        📝 Quiz
        {submitted && <span className="text-sm font-normal text-[#94a3b8]">({score}/{questions.length})</span>}
      </h3>
      <div className="space-y-6">
        {questions.map((q, qIdx) => (
          <div key={qIdx} className={`p-4 rounded-xl border ${
            submitted
              ? answers[qIdx] === q.correctAnswer
                ? 'border-green-500/30 bg-green-500/5'
                : 'border-red-500/30 bg-red-500/5'
              : 'border-[#1e293b]'
          }`}>
            <p className="text-white font-medium mb-3">{qIdx + 1}. {q.question}</p>
            <div className="space-y-2">
              {q.options.map((opt, oIdx) => (
                <label key={oIdx} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  submitted
                    ? oIdx === q.correctAnswer
                      ? 'border-green-500/50 bg-green-500/10'
                      : oIdx === answers[qIdx]
                        ? 'border-red-500/50 bg-red-500/10'
                        : 'border-[#1e293b]'
                    : answers[qIdx] === oIdx
                      ? 'border-[#6366f1] bg-[#6366f1]/10'
                      : 'border-[#1e293b] hover:border-[#334155]'
                }`}>
                  <input type="radio" name={`q-${qIdx}`} checked={answers[qIdx] === oIdx}
                    onChange={() => !submitted && setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                    disabled={submitted}
                    className="accent-[#6366f1]" />
                  <span className="text-sm text-[#e2e8f0]">{opt}</span>
                </label>
              ))}
            </div>
            {submitted && answers[qIdx] !== undefined && (
              <p className="mt-3 text-sm text-[#94a3b8] border-t border-[#1e293b] pt-3">
                <span className="text-green-400 font-medium">✓ {q.explanation}</span>
              </p>
            )}
          </div>
        ))}
      </div>
      {!submitted ? (
        <button onClick={() => setSubmitted(true)} disabled={Object.keys(answers).length !== questions.length}
          className="mt-6 bg-[#6366f1] hover:bg-[#4f46e5] text-white font-medium px-6 py-2.5 rounded-xl transition-colors disabled:opacity-50 text-sm">
          Submit Answers
        </button>
      ) : (
        <button onClick={() => { setAnswers({}); setSubmitted(false); }}
          className="mt-6 bg-[#1a2332] hover:bg-[#1e293b] text-white font-medium px-6 py-2.5 rounded-xl transition-colors text-sm">
          Retry Quiz
        </button>
      )}
    </div>
  );
}
