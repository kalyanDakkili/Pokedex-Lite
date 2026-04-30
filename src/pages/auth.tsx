import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArrowLeft, Zap, Eye, EyeOff, Mail, Lock, CheckCircle } from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const getSupabase = async () => {
    const { createClient } = await import('@supabase/supabase-js');
    return createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  };

  const handleSignup = async () => {
    if (!email || !password) { setError('Please fill in all fields'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    setError('');
    try {
      const supabase = await getSupabase();
      const { error: err } = await supabase.auth.signUp({ email, password });
      if (err) setError(err.message);
      else {
        setSuccess('Account created! You can now sign in.');
        setMode('login');
        setPassword('');
      }
    } catch {
      setError('Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) { setError('Please fill in all fields'); return; }
    setLoading(true);
    setError('');
    try {
      const supabase = await getSupabase();
      const { error: err } = await supabase.auth.signInWithPassword({ email, password });
      if (err) setError(err.message);
      else router.push('/');
    } catch {
      setError('Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => mode === 'signup' ? handleSignup() : handleLogin();

  return (
    <>
      <Head><title>{mode === 'signup' ? 'Create Account' : 'Sign In'} — Pokédex Lite</title></Head>
      <main className="min-h-screen hex-grid flex flex-col items-center justify-center px-4">

        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full"
            style={{ background: '#FFD700', filter: 'blur(140px)', opacity: 0.04 }} />
        </div>

        <div className="w-full max-w-sm relative">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-10 justify-center group">
            <div className="w-9 h-9 rounded-full flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: '#FFD700' }}>
              <Zap size={18} fill="#000" color="#000" />
            </div>
            <span className="font-display text-2xl tracking-wider" style={{ color: '#FFD700' }}>POKÉDEX</span>
            <span className="font-display text-2xl tracking-wider text-white opacity-30">LITE</span>
          </Link>

          {/* Steps indicator */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  background: mode === 'signup' ? '#FFD700' : '#1a1a1a',
                  color: mode === 'signup' ? '#000' : '#FFD700',
                  border: `1px solid ${mode === 'signup' ? '#FFD700' : '#FFD70060'}`,
                }}>
                {mode === 'login' ? <CheckCircle size={14} /> : '1'}
              </div>
              <span className="text-xs font-medium" style={{ color: mode === 'signup' ? '#FFD700' : '#555' }}>
                Create Account
              </span>
            </div>

            <div className="flex-1 max-w-[40px] h-px" style={{ background: mode === 'login' ? '#FFD70060' : '#222' }} />

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  background: mode === 'login' ? '#FFD700' : '#1a1a1a',
                  color: mode === 'login' ? '#000' : '#444',
                  border: `1px solid ${mode === 'login' ? '#FFD700' : '#252525'}`,
                }}>
                2
              </div>
              <span className="text-xs font-medium" style={{ color: mode === 'login' ? '#FFD700' : '#444' }}>
                Sign In
              </span>
            </div>
          </div>

          {/* Card */}
          <div className="rounded-2xl overflow-hidden" style={{ background: '#0f0f0f', border: '1px solid #1e1e1e' }}>

            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b" style={{ borderColor: '#1a1a1a' }}>
              <h1 className="font-display text-3xl text-white tracking-wider">
                {mode === 'signup' ? 'CREATE ACCOUNT' : 'SIGN IN'}
              </h1>
              <p className="text-xs mt-1" style={{ color: '#444' }}>
                {mode === 'signup'
                  ? 'Step 1 — Register your account'
                  : 'Step 2 — Sign in to continue'}
              </p>
            </div>

            <div className="p-6 space-y-4">

              {/* Success message */}
              {success && (
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs"
                  style={{ background: '#3BFF8C12', border: '1px solid #3BFF8C30', color: '#3BFF8C' }}>
                  <CheckCircle size={13} />
                  {success}
                </div>
              )}

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium" style={{ color: '#555' }}>Email</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#333' }} />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError(''); }}
                    onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                    className="search-input w-full pl-9 pr-4 py-3 rounded-xl text-sm"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium" style={{ color: '#555' }}>Password</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#333' }} />
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError(''); }}
                    onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                    className="search-input w-full pl-9 pr-10 py-3 rounded-xl text-sm"
                  />
                  <button
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:text-white"
                    style={{ color: '#333' }}
                  >
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {mode === 'signup' && (
                  <p className="text-xs" style={{ color: '#333' }}>Minimum 6 characters</p>
                )}
              </div>

              {/* Error */}
              {error && (
                <div className="px-3 py-2.5 rounded-xl text-xs"
                  style={{ background: '#FF3B3B12', border: '1px solid #FF3B3B30', color: '#FF3B3B' }}>
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-3 rounded-xl text-sm font-semibold text-black transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: '#FFD700' }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                    {mode === 'signup' ? 'Creating account...' : 'Signing in...'}
                  </span>
                ) : mode === 'signup' ? 'Create Account & Continue' : 'Sign In'}
              </button>

              {/* Switch mode */}
              <p className="text-center text-xs" style={{ color: '#444' }}>
                {mode === 'signup' ? 'Already have an account?' : 'Need an account?'}
                {' '}
                <button
                  onClick={() => { setMode(mode === 'signup' ? 'login' : 'signup'); setError(''); setSuccess(''); }}
                  className="font-medium transition-colors hover:text-white"
                  style={{ color: '#FFD700' }}
                >
                  {mode === 'signup' ? 'Sign in' : 'Create one'}
                </button>
              </p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link href="/" className="inline-flex items-center gap-2 text-xs transition-colors hover:text-white" style={{ color: '#444' }}>
              <ArrowLeft size={12} /> Back to Pokédex
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}