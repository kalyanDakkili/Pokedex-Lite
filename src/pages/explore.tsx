import { useState, useEffect, useCallback } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PokemonCard from '@/components/PokemonCard';
import PokemonModal from '@/components/PokemonModal';
import { fetchPokemonList, fetchPokemonByType, fetchPokemonDetail, POKEMON_TYPES, TYPE_COLORS, Pokemon } from '@/lib/pokemon';
import { useFavorites } from '@/hooks/useFavorites';

const PAGE_SIZE = 24;

export default function Explore() {
  const router = useRouter();
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([]);
  const [displayed, setDisplayed] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [searching, setSearching] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  // Read ?type= query param from URL (e.g. links from the home page type grid)
  useEffect(() => {
    if (!router.isReady) return;
    const typeParam = router.query.type as string | undefined;
    if (typeParam && POKEMON_TYPES.includes(typeParam)) {
      setSelectedType(typeParam);
      setShowFilters(true);
    }
  }, [router.isReady, router.query.type]);

  // Load page or type-filtered list
  const loadPokemon = useCallback(async () => {
    if (search.trim()) return; // skip if searching
    setLoading(true);
    setError('');
    try {
      if (selectedType) {
        const list = await fetchPokemonByType(selectedType);
        const start = page * PAGE_SIZE;
        const slice = list.slice(start, start + PAGE_SIZE);
        const enriched = await Promise.all(
          slice.map(p => fetchPokemonDetail(p.name).then(d => ({ ...p, types: d.types })).catch(() => p))
        );
        setDisplayed(enriched);
        setTotal(list.length);
      } else {
        const { pokemon: list, total: t } = await fetchPokemonList(page * PAGE_SIZE, PAGE_SIZE);
        const enriched = await Promise.all(
          list.map(p => fetchPokemonDetail(p.name).then(d => ({ ...p, types: d.types })).catch(() => p))
        );
        setDisplayed(enriched);
        setTotal(t);
      }
    } catch {
      setError('Failed to load Pokémon. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [page, selectedType, search]);

  useEffect(() => { loadPokemon(); }, [loadPokemon]);

  // Search across ALL pokemon names via API
  useEffect(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      setAllPokemon([]);
      return;
    }

    const timeout = setTimeout(async () => {
      setSearching(true);
      try {
        // Fetch full list of names (limit 2000 to cover all)
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=2000');
        const data = await res.json();
        const matched = data.results.filter((p: { name: string }) =>
          p.name.includes(query)
        );
        const top = matched.slice(0, 40);
        const enriched = await Promise.all(
          top.map(async (p: { name: string; url: string }) => {
            const id = parseInt(p.url.split('/').filter(Boolean).pop()!);
            try {
              const detail = await fetchPokemonDetail(p.name);
              return { id, name: p.name, image: detail.image, types: detail.types };
            } catch {
              return {
                id,
                name: p.name,
                image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
                types: [],
              };
            }
          })
        );
        setAllPokemon(enriched);
      } catch {
        setAllPokemon([]);
      } finally {
        setSearching(false);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [search]);

  const handleTypeSelect = (type: string) => {
    setSelectedType(prev => prev === type ? '' : type);
    setPage(0);
    setSearch('');
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setPage(0);
  };

  const isSearching = search.trim().length > 0;
  const pokemonToShow = isSearching ? allPokemon : displayed;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <>
      <Head><title>Explore — Pokédex Lite</title></Head>
      <Navbar />

      <main className="min-h-screen hex-grid pt-16">
        {/* Hero */}
        <div className="relative overflow-hidden border-b" style={{ borderColor: '#141414', background: 'linear-gradient(180deg, #0d0d0d 0%, #080808 100%)' }}>
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5" style={{ background: '#FFD700', filter: 'blur(80px)' }} />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full opacity-5" style={{ background: '#3B9EFF', filter: 'blur(60px)' }} />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 relative">
            <p className="font-mono text-xs tracking-widest mb-3" style={{ color: '#FFD700' }}>✦ GOTTA CATCH 'EM ALL</p>
            <h1 className="font-display text-6xl sm:text-8xl text-white leading-none mb-4">
              POKÉDEX<br /><span style={{ color: '#FFD700' }}>LITE</span>
            </h1>
            <p className="text-gray-500 text-sm max-w-md">Explore the complete Pokémon database. Search, filter by type, and build your collection.</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2 text-xs" style={{ color: '#444' }}>
                <span className="inline-block w-2 h-2 rounded-full" style={{ background: '#FFD700' }} />
                {total.toLocaleString()} Pokémon
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="sticky top-16 z-30 border-b" style={{ background: 'rgba(8,8,8,0.95)', backdropFilter: 'blur(12px)', borderColor: '#141414' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <div className="flex gap-3 items-center">
              <div className="relative flex-1 max-w-md">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#444' }} />
                <input
                  type="text"
                  placeholder="Search all Pokémon by name..."
                  value={search}
                  onChange={e => handleSearchChange(e.target.value)}
                  className="search-input w-full pl-9 pr-4 py-2.5 rounded-xl text-sm"
                />
                {search && (
                  <button onClick={() => handleSearchChange('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                    <X size={14} style={{ color: '#555' }} />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-colors"
                style={{
                  background: showFilters ? '#FFD700' : '#161616',
                  color: showFilters ? '#000' : '#888',
                  border: '1px solid #222'
                }}
              >
                <SlidersHorizontal size={14} />
                <span className="hidden sm:inline">Filter</span>
                {selectedType && <span className="w-2 h-2 rounded-full bg-red-400" />}
              </button>
            </div>

            {showFilters && (
              <div className="py-3 flex gap-2 flex-wrap">
                {POKEMON_TYPES.map(type => (
                  <button
                    key={type}
                    onClick={() => handleTypeSelect(type)}
                    className="type-badge transition-all"
                    style={{
                      background: selectedType === type ? `${TYPE_COLORS[type]}40` : `${TYPE_COLORS[type]}12`,
                      color: TYPE_COLORS[type],
                      border: `1px solid ${selectedType === type ? TYPE_COLORS[type] : TYPE_COLORS[type] + '30'}`,
                      transform: selectedType === type ? 'scale(1.05)' : 'scale(1)',
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}

            {selectedType && !isSearching && (
              <div className="pb-2 flex items-center gap-2 text-xs" style={{ color: '#666' }}>
                Showing <span style={{ color: TYPE_COLORS[selectedType] }}>{selectedType}</span> type
                <button onClick={() => { setSelectedType(''); setPage(0); }}><X size={12} /></button>
              </div>
            )}

            {isSearching && (
              <div className="pb-2 text-xs" style={{ color: '#666' }}>
                {searching ? 'Searching...' : `${allPokemon.length} results for "${search}"`}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {(loading && !isSearching) || (searching && isSearching) ? (
            <div className="flex flex-col items-center justify-center py-24 gap-6">
              <div className="pokeball-spin w-16 h-16 rounded-full border-4" style={{ borderColor: '#FFD700', borderTopColor: 'transparent' }} />
              <p className="text-sm" style={{ color: '#444' }}>{searching ? 'Searching Pokémon...' : 'Loading Pokémon...'}</p>
            </div>
          ) : error && !isSearching ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <p className="text-red-400">{error}</p>
              <button onClick={loadPokemon} className="px-6 py-2.5 rounded-xl text-sm font-medium" style={{ background: '#FFD700', color: '#000' }}>Retry</button>
            </div>
          ) : pokemonToShow.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24">
              <p className="text-lg mb-2" style={{ color: '#444' }}>No Pokémon found</p>
              <p className="text-sm" style={{ color: '#333' }}>Try a different search or filter</p>
            </div>
          ) : (
            <>
              <div className="pokemon-grid">
                {pokemonToShow.map((p, i) => (
                  <PokemonCard
                    key={p.id}
                    pokemon={p}
                    isFavorite={isFavorite(p.id)}
                    onToggleFavorite={toggleFavorite}
                    onClick={() => setSelectedPokemon(p.name)}
                    style={{ animationDelay: `${i * 30}ms`, animationFillMode: 'both' }}
                  />
                ))}
              </div>

              {/* Pagination — hidden when searching */}
              {!isSearching && totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 mt-12">
                  <button
                    onClick={() => setPage(p => Math.max(0, p - 1))}
                    disabled={page === 0}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm disabled:opacity-30"
                    style={{ background: '#161616', border: '1px solid #222', color: '#888' }}
                  >
                    <ChevronLeft size={16} /> Prev
                  </button>

                  <div className="flex items-center gap-2">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum = i;
                      if (totalPages > 5) {
                        if (page < 3) pageNum = i;
                        else if (page > totalPages - 4) pageNum = totalPages - 5 + i;
                        else pageNum = page - 2 + i;
                      }
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setPage(pageNum)}
                          className="w-9 h-9 rounded-lg text-sm font-medium transition-all"
                          style={{
                            background: page === pageNum ? '#FFD700' : '#161616',
                            color: page === pageNum ? '#000' : '#555',
                            border: `1px solid ${page === pageNum ? '#FFD700' : '#222'}`,
                          }}
                        >
                          {pageNum + 1}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                    disabled={page >= totalPages - 1}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm disabled:opacity-30"
                    style={{ background: '#161616', border: '1px solid #222', color: '#888' }}
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              )}

              <p className="text-center text-xs mt-6" style={{ color: '#333' }}>
                {isSearching
                  ? `Showing ${allPokemon.length} search results`
                  : `Page ${page + 1} of ${totalPages} · ${total.toLocaleString()} total Pokémon`}
              </p>
            </>
          )}
        </div>
      </main>

      {selectedPokemon && (
        <PokemonModal
          pokemonName={selectedPokemon}
          isFavorite={isFavorite(pokemonToShow.find(p => p.name === selectedPokemon)?.id || 0)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setSelectedPokemon(null)}
        />
      )}
    </>
  );
}