import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Zap, Search, Heart, Shield, Star, ChevronDown } from 'lucide-react';
import Navbar from '@/components/Navbar';

const FEATURED = [
  { id: 6,   name: 'Charizard',  type: 'fire',     color: '#FF6B35' },
  { id: 9,   name: 'Blastoise', type: 'water',    color: '#3B9EFF' },
  { id: 3,   name: 'Venusaur',  type: 'grass',    color: '#3BFF8C' },
  { id: 25,  name: 'Pikachu',   type: 'electric', color: '#FFD700' },
  { id: 150, name: 'Mewtwo',    type: 'psychic',  color: '#FF6B9D' },
  { id: 149, name: 'Dragonite', type: 'dragon',   color: '#8B5CF6' },
  { id: 131, name: 'Lapras',    type: 'water',    color: '#3B9EFF' },
  { id: 94,  name: 'Gengar',    type: 'ghost',    color: '#7C3AED' },
];

const TYPES = [
  { name: 'fire', color: '#FF6B35' }, { name: 'water', color: '#3B9EFF' },
  { name: 'grass', color: '#3BFF8C' }, { name: 'electric', color: '#FFD700' },
  { name: 'psychic', color: '#FF6B9D' }, { name: 'ice', color: '#7FFFFF' },
  { name: 'dragon', color: '#8B5CF6' }, { name: 'dark', color: '#6B7280' },
  { name: 'fairy', color: '#FF8DC7' }, { name: 'ghost', color: '#7C3AED' },
  { name: 'steel', color: '#94A3B8' }, { name: 'fighting', color: '#F97316' },
];

const STATS = [
  { value: '1025+', label: 'Pokémon', desc: 'All generations' },
  { value: '18',    label: 'Types',   desc: 'Complete coverage' },
  { value: '100%',  label: 'Free',    desc: 'No cost ever' },
  { value: '<1s',   label: 'Fast',    desc: 'Instant search' },
];

const FEATURES = [
  { icon: <Search size={20} />, title: 'Instant Search', desc: 'Search across all 1025+ Pokémon in real time. Results appear as you type.' },
  { icon: <Shield size={20} />, title: 'Deep Stats',     desc: 'HP, Attack, Defense, Speed and all base stats with visual bar charts.' },
  { icon: <Heart size={20} />,  title: 'Favorites',      desc: 'Heart your favourites. Saved locally — persists across sessions.' },
  { icon: <Star size={20} />,   title: 'Type Filters',   desc: 'Filter by any of the 18 types. Combine with search for pinpoint results.' },
];

export default function Home() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout>();
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => setActiveIdx(i => (i + 1) % FEATURED.length), 2800);
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const active = FEATURED[activeIdx];

  return (
    <>
      <Head>
        <title>Pokédex Lite — Explore the Pokémon Universe</title>
      </Head>
      <Navbar />

      <main className="overflow-x-hidden">

        {/* ═══════════════════════════════════════
            HERO
        ═══════════════════════════════════════ */}
        <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center hex-grid pt-16 overflow-hidden">

          {/* Parallax ambient blobs */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute rounded-full transition-all duration-1000"
              style={{
                width: 700, height: 700,
                top: '10%', right: '-10%',
                background: active.color,
                filter: 'blur(160px)',
                opacity: 0.06,
                transform: `translateY(${scrollY * 0.2}px)`,
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                width: 400, height: 400,
                bottom: '5%', left: '-5%',
                background: '#3B9EFF',
                filter: 'blur(120px)',
                opacity: 0.04,
                transform: `translateY(${scrollY * -0.1}px)`,
              }}
            />
          </div>

          {/* Subtle grid lines */}
          <div className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage: `linear-gradient(#ffffff04 1px, transparent 1px), linear-gradient(90deg, #ffffff04 1px, transparent 1px)`,
              backgroundSize: '80px 80px',
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">

            {/* ── Left ── */}
            <div>
              {/* Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs font-mono tracking-widest"
                style={{ background: '#FFD70010', border: '1px solid #FFD70025', color: '#FFD700' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                POKÉDEX LITE · EST. 2025
              </div>

              {/* Headline */}
              <h1 className="font-display leading-none text-white mb-6"
                style={{ fontSize: 'clamp(4.5rem, 11vw, 9rem)' }}>
                EXPLORE<br />
                THE<br />
                <span className="relative inline-block">
                  <span style={{
                    color: 'transparent',
                    WebkitTextStroke: `2px ${active.color}`,
                    transition: 'all 0.6s ease',
                  }}>
                    POKÉMON
                  </span>
                </span><br />
                <span style={{ color: '#FFD700' }}>UNIVERSE.</span>
              </h1>

              <p className="text-base leading-relaxed mb-10 max-w-md" style={{ color: '#555' }}>
                The fastest, cleanest Pokédex on the web. Search, filter by type, explore stats and build your personal collection — all in one place.
              </p>

              {/* CTA row */}
              <div className="flex flex-wrap gap-4 mb-14">
                <Link
                  href="/explore"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-black text-sm transition-all hover:scale-105"
                  style={{ background: '#FFD700', boxShadow: `0 0 50px ${active.color}50` }}
                >
                  Start Exploring
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/favorites"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-sm transition-all hover:border-gray-600"
                  style={{ background: 'transparent', border: '1px solid #2a2a2a', color: '#888' }}
                >
                  <Heart size={15} style={{ color: '#FF3B3B' }} />
                  My Favorites
                </Link>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-4 gap-4 max-w-sm">
                {STATS.map(s => (
                  <div key={s.label}>
                    <p className="font-display text-2xl" style={{ color: '#FFD700' }}>{s.value}</p>
                    <p className="text-xs font-medium text-white mt-0.5">{s.label}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#444' }}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Right: Pokemon showcase ── */}
            <div className="relative flex items-center justify-center min-h-[480px]">

              {/* Rotating outer rings */}
              {[340, 280, 220].map((size, i) => (
                <div
                  key={size}
                  className="absolute rounded-full border"
                  style={{
                    width: size, height: size,
                    borderColor: `${active.color}${['15', '20', '30'][i]}`,
                    borderStyle: i === 2 ? 'solid' : 'dashed',
                    animation: `spin ${[25, 18, 12][i]}s linear infinite ${i % 2 ? 'reverse' : ''}`,
                    transition: 'border-color 0.8s ease',
                  }}
                />
              ))}

              {/* Glow core */}
              <div
                className="absolute rounded-full transition-all duration-1000"
                style={{ width: 200, height: 200, background: active.color, filter: 'blur(70px)', opacity: 0.25 }}
              />

              {/* Pokemon image */}
              <div className="relative z-10 flex flex-col items-center">
                <img
                  key={active.id}
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${active.id}.png`}
                  alt={active.name}
                  className="object-contain select-none"
                  style={{
                    width: 220, height: 220,
                    animation: 'fadeIn 0.5s ease, float 3s ease-in-out infinite',
                    filter: `drop-shadow(0 30px 60px ${active.color}60)`,
                  }}
                />

                {/* Name plate */}
                <div
                  className="mt-6 px-6 py-3 rounded-2xl flex flex-col items-center gap-1"
                  style={{ background: '#0d0d0d', border: `1px solid ${active.color}30` }}
                >
                  <span className="font-mono text-xs" style={{ color: active.color }}>
                    #{String(active.id).padStart(3, '0')}
                  </span>
                  <span className="font-display text-2xl text-white tracking-wider capitalize">
                    {active.name}
                  </span>
                  <span
                    className="text-xs px-3 py-0.5 rounded-full uppercase tracking-widest font-medium"
                    style={{ background: `${active.color}20`, color: active.color, border: `1px solid ${active.color}40` }}
                  >
                    {active.type}
                  </span>
                </div>
              </div>

              {/* Floating thumbnail selectors */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                {FEATURED.map((f, i) => (
                  <button
                    key={f.id}
                    onClick={() => { setActiveIdx(i); clearInterval(intervalRef.current); }}
                    className="relative rounded-xl overflow-hidden transition-all duration-300"
                    style={{
                      width: i === activeIdx ? 52 : 40,
                      height: i === activeIdx ? 52 : 40,
                      background: i === activeIdx ? `${f.color}20` : '#111',
                      border: `1px solid ${i === activeIdx ? f.color : '#222'}`,
                      opacity: i === activeIdx ? 1 : 0.5,
                    }}
                  >
                    <img
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${f.id}.png`}
                      alt={f.name}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-25">
            <span className="font-mono text-xs tracking-widest text-white">SCROLL</span>
            <ChevronDown size={16} className="text-white animate-bounce" />
          </div>
        </section>

        {/* ═══════════════════════════════════════
            MARQUEE TICKER
        ═══════════════════════════════════════ */}
        <div className="border-y overflow-hidden" style={{ borderColor: '#141414', background: '#060606' }}>
          <div className="flex" style={{ animation: 'marquee 25s linear infinite' }}>
            {[...Array(3)].map((_, ri) =>
              TYPES.map(t => (
                <div key={`${ri}-${t.name}`} className="flex items-center gap-4 px-6 py-4 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: t.color }} />
                  <span className="font-display text-sm tracking-widest uppercase" style={{ color: '#222' }}>{t.name}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ═══════════════════════════════════════
            FEATURES
        ═══════════════════════════════════════ */}
        <section className="py-32 px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left text */}
            <div>
              <p className="font-mono text-xs tracking-widest mb-4" style={{ color: '#FFD700' }}>BUILT FOR TRAINERS</p>
              <h2 className="font-display text-5xl sm:text-6xl text-white leading-none mb-6">
                EVERYTHING<br />YOU NEED.
              </h2>
              <p className="text-sm leading-relaxed mb-10 max-w-sm" style={{ color: '#555' }}>
                A fully-featured Pokédex that loads fast, looks great on any device, and gives you the data you actually care about.
              </p>
              <Link
                href="/explore"
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-xl text-sm font-semibold text-black transition-all hover:scale-105"
                style={{ background: '#FFD700' }}
              >
                Open Pokédex
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Right feature cards */}
            <div className="grid grid-cols-2 gap-3">
              {FEATURES.map((f, i) => (
                <div
                  key={f.title}
                  className="p-5 rounded-2xl group transition-all duration-300 hover:-translate-y-1 cursor-default"
                  style={{
                    background: '#0a0a0a',
                    border: '1px solid #181818',
                    animationDelay: `${i * 100}ms`,
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-4 transition-colors"
                    style={{ background: '#FFD70012', color: '#FFD700' }}
                  >
                    {f.icon}
                  </div>
                  <h3 className="font-semibold text-sm text-white mb-1.5">{f.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: '#444' }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            TYPE SHOWCASE GRID
        ═══════════════════════════════════════ */}
        <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-mono text-xs tracking-widest mb-3" style={{ color: '#FFD700' }}>18 TYPES · ALL COVERED</p>
            <h2 className="font-display text-5xl text-white">PICK YOUR TYPE</h2>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {TYPES.map(type => (
              <Link
                key={type.name}
                href={`/explore?type=${type.name}`}
                className="group flex flex-col items-center gap-2 py-4 px-2 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: '#0a0a0a',
                  border: `1px solid #181818`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${type.color}20`, border: `1px solid ${type.color}40` }}
                >
                  <div className="w-full h-full rounded-xl flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full" style={{ background: type.color, boxShadow: `0 0 8px ${type.color}` }} />
                  </div>
                </div>
                <span
                  className="text-xs font-medium capitalize tracking-wide transition-colors"
                  style={{ color: '#555' }}
                >
                  {type.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════
            CTA BANNER
        ═══════════════════════════════════════ */}
        <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto pb-24">
          <div
            className="relative overflow-hidden rounded-3xl px-8 sm:px-16 py-16 text-center"
            style={{ background: '#0a0a0a', border: '1px solid #1a1a1a' }}
          >
            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px" style={{ background: 'linear-gradient(90deg, transparent, #FFD70060, transparent)' }} />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full" style={{ background: '#FFD700', filter: 'blur(60px)', opacity: 0.06 }} />
            </div>

            {/* Floating pokemon silhouettes */}
            <div className="absolute left-4 bottom-0 opacity-10">
              <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png" alt="" style={{ width: 120, height: 120, objectFit: 'contain' }} />
            </div>
            <div className="absolute right-4 bottom-0 opacity-10">
              <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png" alt="" style={{ width: 120, height: 120, objectFit: 'contain' }} />
            </div>

            <div className="relative z-10">
              <p className="font-mono text-xs tracking-widest mb-4" style={{ color: '#FFD700' }}>✦ READY TO START?</p>
              <h2 className="font-display text-5xl sm:text-6xl text-white mb-4 leading-none">
                GOTTA CATCH<br />
                <span style={{ color: '#FFD700' }}>'EM ALL.</span>
              </h2>
              <p className="text-sm mb-10 max-w-md mx-auto" style={{ color: '#555' }}>
                Jump into the full Pokédex. Over a thousand Pokémon waiting to be explored, favorited, and collected.
              </p>
              <Link
                href="/explore"
                className="group inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-semibold text-black text-sm transition-all hover:scale-105"
                style={{ background: '#FFD700', boxShadow: '0 0 60px #FFD70040' }}
              >
                Explore Now
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            FOOTER
        ═══════════════════════════════════════ */}
        <footer className="border-t py-10" style={{ borderColor: '#111' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#FFD700' }}>
                <Zap size={12} fill="#000" color="#000" />
              </div>
              <span className="font-display text-lg" style={{ color: '#FFD700' }}>POKÉDEX LITE</span>
            </div>
            <p className="text-xs" style={{ color: '#2a2a2a' }}>
              Powered by PokéAPI · Built with Next.js &amp; Supabase · Data from Bulbapedia
            </p>
            <div className="flex items-center gap-4">
              <Link href="/explore" className="text-xs transition-colors hover:text-white" style={{ color: '#333' }}>Explore</Link>
              <Link href="/favorites" className="text-xs transition-colors hover:text-white" style={{ color: '#333' }}>Favorites</Link>
              <Link href="/auth" className="text-xs transition-colors hover:text-white" style={{ color: '#333' }}>Sign In</Link>
            </div>
          </div>
        </footer>
      </main>

      <style jsx global>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.33%); }
        }
      `}</style>
    </>
  );
}