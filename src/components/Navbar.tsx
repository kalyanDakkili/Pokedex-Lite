import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { Heart, LogOut, Menu, X, Zap } from 'lucide-react';

export default function Navbar() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;

    import('@supabase/supabase-js').then(({ createClient }) => {
      const supabase = createClient(url, key);
      supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
        setUser(session?.user ?? null);
      });
      return () => subscription.unsubscribe();
    });
  }, []);

  const handleLogout = async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;
    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(url, key);
    await supabase.auth.signOut();
    router.push('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 border-b" style={{ background: 'rgba(8,8,8,0.9)', backdropFilter: 'blur(12px)', borderColor: '#1a1a1a' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#FFD700' }}>
              <Zap size={16} fill="#000" color="#000" />
            </div>
            <span className="font-display text-2xl tracking-wider" style={{ color: '#FFD700' }}>POKÉDEX</span>
            <span className="font-display text-2xl tracking-wider text-white opacity-40">LITE</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/explore" className={`text-sm font-medium transition-colors ${router.pathname === '/explore' ? 'text-yellow-400' : 'text-gray-400 hover:text-white'}`}>
              Explore
            </Link>
            <Link href="/favorites" className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${router.pathname === '/favorites' ? 'text-yellow-400' : 'text-gray-400 hover:text-white'}`}>
              <Heart size={14} /> Favorites
            </Link>
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#FFD700', color: '#000' }}>
                    {user.email?.[0].toUpperCase()}
                  </div>
                  <span className="text-xs text-gray-300 max-w-[120px] truncate">{user.email}</span>
                </div>
                <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-red-400 transition-colors">
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <Link href="/auth" className="px-4 py-2 rounded-lg text-sm font-medium text-black" style={{ background: '#FFD700' }}>
                Sign In
              </Link>
            )}
          </div>

          <button className="md:hidden text-gray-400" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t px-4 py-4 space-y-3" style={{ background: '#0c0c0c', borderColor: '#1a1a1a' }}>
          <Link href="/explore" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-300 hover:text-white py-2">Explore</Link>
          <Link href="/favorites" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-sm text-gray-300 hover:text-white py-2">
            <Heart size={14} /> Favorites
          </Link>
          {user ? (
            <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-red-400 py-2">
              <LogOut size={14} /> Sign Out
            </button>
          ) : (
            <Link href="/auth" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-black px-4 py-2 rounded-lg text-center" style={{ background: '#FFD700' }}>
              Sign In
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}