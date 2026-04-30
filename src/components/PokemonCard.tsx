import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Pokemon, TYPE_COLORS } from '@/lib/pokemon';

interface Props {
  pokemon: Pokemon;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onClick: () => void;
  style?: React.CSSProperties;
}

export default function PokemonCard({ pokemon, isFavorite, onToggleFavorite, onClick, style }: Props) {
  const primaryType = pokemon.types[0] || 'normal';
  const secondaryType = pokemon.types[1];
  const typeColor = TYPE_COLORS[primaryType] || '#9CA3AF';
  const secondColor = secondaryType ? TYPE_COLORS[secondaryType] : typeColor;

  return (
    <div
      className="group relative cursor-pointer fade-in"
      onClick={onClick}
      style={style}
    >
      <div
        className="relative overflow-hidden rounded-2xl transition-all duration-500 group-hover:-translate-y-2"
        style={{
          background: '#0e0e0e',
          border: '1px solid #1e1e1e',
          boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
        }}
      >
        {/* Hover radial bg */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${typeColor}18 0%, transparent 65%)`,
          }}
        />

        {/* Top border shimmer */}
        <div
          className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(90deg, transparent, ${typeColor}80, transparent)`,
          }}
        />

        {/* TYPE COLOR DIAGONAL SPLIT — top-right corner */}
        <div className="absolute top-0 right-0 overflow-hidden rounded-tr-2xl" style={{ width: 54, height: 54 }}>
          <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
            <polygon points="54,0 0,0 54,54" fill={typeColor} opacity="0.15" />
            {secondaryType && (
              <polygon points="54,0 26,0 54,28" fill={secondColor} opacity="0.25" />
            )}
          </svg>
        </div>

        {/* Header row */}
        <div className="relative flex items-center justify-between px-4 pt-4 pb-1">
          <span className="font-mono text-xs font-medium tracking-wider" style={{ color: '#666666' }}>
            #{String(pokemon.id).padStart(3, '0')}
          </span>
          <button
            onClick={e => { e.stopPropagation(); onToggleFavorite(pokemon.id); }}
            className="relative z-10 w-7 h-7 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110 active:scale-95"
            style={{
              background: isFavorite ? '#FF3B3B15' : 'transparent',
              border: `1px solid ${isFavorite ? '#FF3B3B40' : '#404040'}`,
            }}
          >
            <Heart
              size={13}
              fill={isFavorite ? '#FF3B3B' : 'none'}
              color={isFavorite ? '#FF3B3B' : '#666666'}
              strokeWidth={2}
            />
          </button>
        </div>

        {/* Pokemon image */}
        <div className="relative flex items-center justify-center px-4 py-2" style={{ height: 140 }}>
          <div
            className="absolute inset-0 m-auto w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
            style={{ background: typeColor }}
          />
          <div
            className="absolute inset-0 m-auto w-28 h-28 rounded-full"
            style={{ background: `${typeColor}08` }}
          />
          <Image
            src={pokemon.image}
            alt={pokemon.name}
            width={110}
            height={110}
            className="object-contain relative z-10 transition-all duration-500 group-hover:scale-110 drop-shadow-2xl"
            onError={e => {
  const img = e.target as HTMLImageElement;
  const id = pokemon.id;
  if (img.src.includes('official-artwork')) {
    img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${id}.png`;
  } else if (img.src.includes('/home/')) {
    img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  } else {
    // Final fallback — pokeball placeholder
    img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png`;
  }
}}
            unoptimized
          />
        </div>

        {/* Bottom info */}
        <div className="relative px-4 pt-3 pb-4" style={{ borderTop: '1px solid #161616' }}>
          <h3
            className="capitalize font-semibold text-sm text-center mb-3 tracking-wide"
            style={{ color: '#e8e8e8', letterSpacing: '0.03em' }}
          >
            {pokemon.name.replace(/-/g, ' ')}
          </h3>
          <div className="flex gap-1.5 justify-center flex-wrap">
            {pokemon.types.map(type => (
              <span
                key={type}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full font-medium uppercase tracking-wider"
                style={{
                  background: `${TYPE_COLORS[type]}18`,
                  color: TYPE_COLORS[type],
                  border: `1px solid ${TYPE_COLORS[type]}35`,
                  fontSize: '10px',
                }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom glow line */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-0 group-hover:w-3/4 transition-all duration-500"
          style={{ background: `linear-gradient(90deg, transparent, ${typeColor}, transparent)` }}
        />
      </div>

      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 blur-xl"
        style={{ background: typeColor, transform: 'translateY(8px) scale(0.85)' }}
      />
    </div>
  );
}