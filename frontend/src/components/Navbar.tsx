import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const links = [
    { to: '/', label: 'Dashboard' },
    { to: '/study', label: 'New Study' },
    { to: '/history', label: 'History' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0b1120]/80 backdrop-blur-lg border-b border-[#1e293b]">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white">
          <span>🧠</span> Study Buddy
        </Link>
        <div className="flex items-center gap-1">
          {links.map((link) => (
            <Link key={link.to} to={link.to}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? 'bg-[#6366f1]/20 text-[#6366f1]'
                  : 'text-[#94a3b8] hover:text-white hover:bg-[#1a2332]'
              }`}>
              {link.label}
            </Link>
          ))}
          <div className="ml-4 pl-4 border-l border-[#1e293b] flex items-center gap-3">
            <span className="text-sm text-[#94a3b8]">{user?.name}</span>
            <button onClick={logout}
              className="text-xs px-3 py-1.5 rounded-lg bg-[#1a2332] text-[#94a3b8] hover:text-white transition-colors">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
