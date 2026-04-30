import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Heart, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PokemonCard from '@/components/PokemonCard';
import PokemonModal from '@/components/PokemonModal';
import { fetchPokemonDetail, Pokemon } from '@/lib/pokemon';
import { useFavorites } from '@/hooks/useFavorites';

export default function Favorites() {
  const { favorites, isFavorite, toggleFavorite, loaded } = useFavorites();
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);

  useEffect(() => {
    if (!loaded || favorites.size === 0) { setPokemon([]); return; }
    setLoading(true);
    Promise.all(
      [...favorites].map(id =>
        fetchPokemonDetail(String(id)).then(d => ({
          id: d.id, name: d.name, image: d.image, types: d.types,
        })).catch(() => null)
      )
    )
      .then(results => setPokemon(results.filter(Boolean) as Pokemon[]))
      .finally(() => setLoading(false));
  }, [favorites, loaded]);

  return (
    <>
      <Head><title>Favorites — Pokédex Lite</title></Head>
      <Navbar />
      <main className="min-h-screen hex-grid pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/" className="flex items-center gap-2 text-sm transition-colors hover:text-white" style={{ color: '#555' }}>
              <ArrowLeft size={16} /> Back
            </Link>
            <div className="h-4 w-px" style={{ background: '#222' }} />
            <div className="flex items-center gap-2">
              <Heart size={18} fill="#FF3B3B" color="#FF3B3B" />
              <h1 className="font-display text-3xl text-white tracking-wider">FAVORITES</h1>
            </div>
            <span className="font-mono text-sm px-2 py-0.5 rounded" style={{ background: '#1a1a1a', color: '#555' }}>
              {favorites.size}
            </span>
          </div>

          {!loaded || loading ? (
            <div className="flex justify-center py-20">
              <div className="flex gap-2">
                <div className="loading-dot" /><div className="loading-dot" /><div className="loading-dot" />
              </div>
            </div>
          ) : pokemon.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Heart size={48} style={{ color: '#222' }} />
              <p className="text-lg" style={{ color: '#444' }}>No favorites yet</p>
              <p className="text-sm" style={{ color: '#333' }}>Browse Pokémon and tap the heart to save them</p>
              <Link href="/" className="mt-2 px-6 py-2.5 rounded-xl text-sm font-medium" style={{ background: '#FFD700', color: '#000' }}>
                Explore Pokémon
              </Link>
            </div>
          ) : (
            <div className="pokemon-grid">
              {pokemon.map((p, i) => (
                <PokemonCard
                  key={p.id}
                  pokemon={p}
                  isFavorite={isFavorite(p.id)}
                  onToggleFavorite={toggleFavorite}
                  onClick={() => setSelectedPokemon(p.name)}
                  style={{ animationDelay: `${i * 40}ms`, animationFillMode: 'both' }}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {selectedPokemon && (
        <PokemonModal
          pokemonName={selectedPokemon}
          isFavorite={isFavorite(pokemon.find(p => p.name === selectedPokemon)?.id || 0)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setSelectedPokemon(null)}
        />
      )}
    </>
  );
}
