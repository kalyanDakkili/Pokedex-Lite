import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, Heart, Zap, Shield, Swords, Wind } from 'lucide-react';
import { PokemonDetail, fetchPokemonDetail, TYPE_COLORS } from '@/lib/pokemon';

interface Props {
  pokemonName: string;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onClose: () => void;
}

const STAT_ICONS: Record<string, React.ReactNode> = {
  hp: <Heart size={12} />,
  attack: <Swords size={12} />,
  defense: <Shield size={12} />,
  speed: <Wind size={12} />,
  'special-attack': <Zap size={12} />,
  'special-defense': <Shield size={12} />,
};

export default function PokemonModal({ pokemonName, isFavorite, onToggleFavorite, onClose }: Props) {
  const [detail, setDetail] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    fetchPokemonDetail(pokemonName)
      .then(setDetail)
      .catch(() => setError('Failed to load Pokémon details'))
      .finally(() => setLoading(false));
  }, [pokemonName]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const primaryType = detail?.types[0] || 'normal';
  const typeColor = TYPE_COLORS[primaryType] || '#9CA3AF';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content w-full max-w-lg rounded-2xl overflow-hidden"
        style={{ background: '#111', border: '1px solid #222', maxHeight: '90vh', overflowY: 'auto' }}
        onClick={e => e.stopPropagation()}
      >
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="flex gap-2">
              <div className="loading-dot" /><div className="loading-dot" /><div className="loading-dot" />
            </div>
            <p className="text-sm" style={{ color: '#555' }}>Loading Pokémon data...</p>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <p className="text-red-400 text-sm">{error}</p>
            <button onClick={onClose} className="text-sm text-gray-500 hover:text-white">Close</button>
          </div>
        )}

        {detail && !loading && (
          <>
            {/* Header */}
            <div className="relative px-6 py-8" style={{ background: `linear-gradient(135deg, ${typeColor}18 0%, #111 70%)` }}>
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  onClick={() => onToggleFavorite(detail.id)}
                  className="p-2 rounded-full transition-all hover:scale-110"
                  style={{ background: '#1a1a1a' }}
                >
                  <Heart size={16} fill={isFavorite ? '#FF3B3B' : 'none'} color={isFavorite ? '#FF3B3B' : '#555'} />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full transition-colors hover:text-white"
                  style={{ background: '#1a1a1a', color: '#555' }}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${typeColor}30 0%, transparent 70%)` }} />
                  <Image
                    src={detail.image}
                    alt={detail.name}
                    width={140}
                    height={140}
                    className="object-contain relative z-10"
                    unoptimized
                  />
                </div>
                <div>
                  <p className="font-mono text-sm mb-1" style={{ color: '#555' }}>#{String(detail.id).padStart(3, '0')}</p>
                  <h2 className="font-display text-4xl sm:text-5xl text-white capitalize mb-3">{detail.name}</h2>
                  <div className="flex gap-2 flex-wrap">
                    {detail.types.map(type => (
                      <span
                        key={type}
                        className="type-badge"
                        style={{ background: `${TYPE_COLORS[type]}25`, color: TYPE_COLORS[type], border: `1px solid ${TYPE_COLORS[type]}50` }}
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-3 border-t border-b" style={{ borderColor: '#1a1a1a' }}>
              {[
                { label: 'Height', value: `${(detail.height / 10).toFixed(1)}m` },
                { label: 'Weight', value: `${(detail.weight / 10).toFixed(1)}kg` },
                { label: 'Base XP', value: detail.baseExperience || '—' },
              ].map(({ label, value }) => (
                <div key={label} className="py-4 text-center" style={{ borderRight: '1px solid #1a1a1a' }}>
                  <p className="text-xs mb-1" style={{ color: '#555' }}>{label}</p>
                  <p className="font-semibold text-sm text-white">{value}</p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="px-6 py-5">
              <h3 className="font-display text-lg text-white mb-4 tracking-wide">BASE STATS</h3>
              <div className="space-y-3">
                {detail.stats.map(stat => (
                  <div key={stat.name} className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 min-w-[120px]">
                      <span style={{ color: typeColor }}>{STAT_ICONS[stat.name] || <Zap size={12} />}</span>
                      <span className="text-xs capitalize" style={{ color: '#666' }}>{stat.name.replace('-', ' ')}</span>
                    </div>
                    <span className="font-mono text-xs text-white w-8 text-right">{stat.value}</span>
                    <div className="stat-bar flex-1">
                      <div
                        className="stat-fill"
                        style={{ width: `${Math.min(100, (stat.value / 255) * 100)}%`, background: typeColor }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Abilities */}
            <div className="px-6 pb-4">
              <h3 className="font-display text-lg text-white mb-3 tracking-wide">ABILITIES</h3>
              <div className="flex gap-2 flex-wrap">
                {detail.abilities.map(ability => (
                  <span
                    key={ability}
                    className="px-3 py-1 rounded-full text-xs capitalize"
                    style={{ background: '#1a1a1a', border: '1px solid #252525', color: '#aaa' }}
                  >
                    {ability.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>

            {/* Moves */}
            <div className="px-6 pb-6">
              <h3 className="font-display text-lg text-white mb-3 tracking-wide">MOVES</h3>
              <div className="flex gap-2 flex-wrap">
                {detail.moves.map(move => (
                  <span
                    key={move}
                    className="px-3 py-1 rounded-full text-xs capitalize"
                    style={{ background: `${typeColor}15`, border: `1px solid ${typeColor}30`, color: typeColor }}
                  >
                    {move.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
