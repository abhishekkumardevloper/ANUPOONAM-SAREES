import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert, Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function AdminLogin() {
  const { login } = useAdmin();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@anupoonam.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(email, password);
    if (res.success) {
      navigate('/admin/dashboard', { replace: true });
    } else {
      setError(res.error || 'Login failed.');
    }
  };

  return (
    <div className="min-h-screen bg-warm-ivory flex flex-col items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-md bg-white border border-antique-gold/35 shadow-luxury p-7 sm:p-9"
      >
        <div className="text-center mb-6">
          <span className="inline-block px-3 py-1 bg-charcoal text-antique-gold text-[10px] tracking-[0.22em] uppercase font-semibold mb-3">
            Atelier Admin Portal
          </span>
          <h1 className="font-heading text-3xl tracking-[0.18em] uppercase text-charcoal">
            ANUPOONAM SAREES
          </h1>
          <p className="text-xs text-charcoal/60 mt-1">
            Phase 1 Mock Storefront Administration
          </p>
        </div>

        {/* Security Warning Banner */}
        <div className="mb-6 p-3.5 bg-amber-50 border border-amber-300/80 text-amber-950 text-xs flex items-start gap-2.5 leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="block uppercase tracking-wider text-[11px] mb-0.5">
              Demo Authentication Only
            </strong>
            <span>
              This login screen is for Phase 1 frontend demonstration and is <strong>not secure production authentication</strong>. Supabase Auth with role-based access will replace this in Phase 2.
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="form-label" htmlFor="admin-email">Demo Email</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              className="form-input"
              required
            />
          </div>

          <div>
            <label className="form-label" htmlFor="admin-password">Demo Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              className="form-input"
              required
            />
          </div>

          {error && (
            <p className="text-xs text-royal-red bg-red-50 border border-red-200 px-3 py-2">
              {error}
            </p>
          )}

          <div className="p-3 bg-soft-cream/70 border border-antique-gold/25 text-xs text-charcoal/80 flex items-center justify-between">
            <div>
              <p className="font-semibold">Demo Credentials:</p>
              <p className="font-mono text-[11px]">admin@anupoonam.com / admin123</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEmail('admin@anupoonam.com');
                setPassword('admin123');
                setError('');
              }}
              className="text-[11px] uppercase tracking-wider font-semibold text-royal-red hover:underline"
            >
              Auto-fill
            </button>
          </div>

          <button type="submit" className="btn-primary w-full justify-center">
            <Lock className="w-4 h-4 text-antique-gold" />
            <span>Enter Demo Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-soft-cream text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-charcoal/65 hover:text-royal-red"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Storefront</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
