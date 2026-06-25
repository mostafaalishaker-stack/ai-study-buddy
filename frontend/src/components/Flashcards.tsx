import { useState } from 'react';
import { FlashCard } from '../types';

export default function Flashcards({ cards }: { cards: FlashCard[] }) {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [currentIndex, setCurrentIndex] = useState(0);

  const card = cards[currentIndex];
  const isFlipped = flipped[currentIndex] || false;

  const next = () => { if (currentIndex < cards.length - 1) { setCurrentIndex((i) => i + 1); setFlipped({}); } };
  const prev = () => { if (currentIndex > 0) { setCurrentIndex((i) => i - 1); setFlipped({}); } };

  return (
    <div className="bg-[#131c31] border border-[#1e293b] rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">🔖 Flashcards</h3>
      <div className="text-center text-sm text-[#64748b] mb-4">Card {currentIndex + 1} of {cards.length}</div>
      <div className="flex justify-center mb-6">
        <div onClick={() => setFlipped((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }))}
          className="w-full max-w-lg h-48 bg-[#0b1120] border border-[#1e293b] rounded-2xl flex items-center justify-center p-6 cursor-pointer hover:border-[#6366f1]/30 transition-all select-none">
          <p className="text-lg text-center text-white font-medium">{isFlipped ? card.back : card.front}</p>
        </div>
      </div>
      <p className="text-center text-xs text-[#64748b] mb-4">Click card to flip</p>
      <div className="flex justify-center gap-3">
        <button onClick={prev} disabled={currentIndex === 0}
          className="px-4 py-2 bg-[#1a2332] border border-[#1e293b] rounded-lg text-sm text-[#94a3b8] hover:text-white disabled:opacity-30 transition-colors">
          ← Previous
        </button>
        <span className="text-sm text-[#64748b] flex items-center">
          {flipped[currentIndex] ? '👁️' : '🔄'}
        </span>
        <button onClick={next} disabled={currentIndex === cards.length - 1}
          className="px-4 py-2 bg-[#1a2332] border border-[#1e293b] rounded-lg text-sm text-[#94a3b8] hover:text-white disabled:opacity-30 transition-colors">
          Next →
        </button>
      </div>
    </div>
  );
}
