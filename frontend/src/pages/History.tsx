import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { SessionSummary } from '../types';

export default function History() {
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.study.sessions()
      .then(setSessions)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    await api.study.delete(id);
    setSessions((prev) => prev.filter((s) => s._id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-6">📚 Study History</h1>
      {loading ? (
        <p className="text-[#94a3b8]">Loading...</p>
      ) : sessions.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">📖</div>
          <p className="text-[#94a3b8]">No study sessions yet.</p>
          <Link to="/study" className="inline-block mt-4 text-[#6366f1] hover:underline">Start your first study session →</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((s) => (
            <div key={s._id} className="bg-[#131c31] border border-[#1e293b] rounded-xl p-4 flex items-center justify-between hover:border-[#6366f1]/30 transition-colors">
              <Link to={`/study/${s._id}`} className="flex-1 min-w-0">
                <h3 className="text-white font-medium truncate">{s.title}</h3>
                <p className="text-xs text-[#64748b] mt-1">{new Date(s.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
              </Link>
              <button onClick={() => handleDelete(s._id)} className="text-[#64748b] hover:text-red-400 transition-colors ml-4 flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
