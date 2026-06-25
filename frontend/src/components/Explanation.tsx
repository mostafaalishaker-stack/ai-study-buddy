import ReactMarkdown from 'react-markdown';

export default function Explanation({ text }: { text: string }) {
  return (
    <div className="bg-[#131c31] border border-[#1e293b] rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">📖 Explanation</h3>
      <div className="prose prose-invert max-w-none text-sm leading-relaxed text-[#e2e8f0] [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white [&_strong]:text-white [&_code]:bg-[#0b1120] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm [&_ul]:pl-5 [&_ol]:pl-5 [&_li]:mb-1">
        <ReactMarkdown>{text}</ReactMarkdown>
      </div>
    </div>
  );
}
