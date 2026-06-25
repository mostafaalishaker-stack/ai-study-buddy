import { useState, FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (isRegister) await register(email, password, name);
      else await login(email, password);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🧠</div>
          <h1 className="text-2xl font-bold text-white">AI Study Buddy</h1>
          <p className="text-[#94a3b8] mt-2">Understand anything instantly</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-[#131c31] border border-[#1e293b] rounded-2xl p-8 space-y-5">
          <h2 className="text-xl font-semibold text-center">{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
          {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg">{error}</div>}
          {isRegister && (
            <div>
              <label className="block text-sm text-[#94a3b8] mb-1.5">Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                className="w-full bg-[#0b1120] border border-[#1e293b] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#6366f1] transition-colors"
                required />
            </div>
          )}
          <div>
            <label className="block text-sm text-[#94a3b8] mb-1.5">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full bg-[#0b1120] border border-[#1e293b] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#6366f1] transition-colors"
              required />
          </div>
          <div>
            <label className="block text-sm text-[#94a3b8] mb-1.5">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full bg-[#0b1120] border border-[#1e293b] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#6366f1] transition-colors"
              required minLength={6} />
          </div>
          <button type="submit" disabled={submitting}
            className="w-full bg-[#6366f1] hover:bg-[#4f46e5] text-white font-medium py-2.5 rounded-lg transition-colors disabled:opacity-50">
            {submitting ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
          </button>
          <p className="text-center text-sm text-[#64748b]">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button type="button" onClick={() => setIsRegister(!isRegister)}
              className="text-[#6366f1] hover:underline">
              {isRegister ? 'Sign In' : 'Register'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
