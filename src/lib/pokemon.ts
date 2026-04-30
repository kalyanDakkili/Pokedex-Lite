export const POKEMON_TYPES = [
  'fire', 'water', 'grass', 'electric', 'psychic', 'ice',
  'dragon', 'dark', 'fairy', 'normal', 'fighting', 'flying',
  'poison', 'ground', 'rock', 'bug', 'ghost', 'steel',
];

export const TYPE_COLORS: Record<string, string> = {
  fire: '#FF6B35', water: '#3B9EFF', grass: '#3BFF8C',
  electric: '#FFD700', psychic: '#FF6B9D', ice: '#7FFFFF',
  dragon: '#8B5CF6', dark: '#6B7280', fairy: '#FF8DC7',
  normal: '#9CA3AF', fighting: '#F97316', flying: '#93C5FD',
  poison: '#A855F7', ground: '#D97706', rock: '#78716C',
  bug: '#84CC16', ghost: '#7C3AED', steel: '#94A3B8',
};

export interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
}

export interface PokemonDetail extends Pokemon {
  stats: { name: string; value: number }[];
  abilities: string[];
  height: number;
  weight: number;
  baseExperience: number;
  moves: string[];
}

export function getPokemonImage(id: number, sprites?: any): string {
  if (sprites) {
    return sprites.other?.['official-artwork']?.front_default
      || sprites.other?.home?.front_default
      || sprites.front_default
      || getFallbackImage(id);
  }
  return getFallbackImage(id);
}

function getFallbackImage(id: number): string {
  if (id <= 1025) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  }
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${id}.png`;
}

export async function fetchPokemonList(offset: number, limit: number): Promise<{ pokemon: Pokemon[]; total: number }> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
  if (!res.ok) throw new Error('Failed to fetch Pokemon list');
  const data = await res.json();

  const pokemon = data.results.map((p: { name: string; url: string }) => {
    const id = parseInt(p.url.split('/').filter(Boolean).pop()!);
    return {
      id,
      name: p.name,
      image: getFallbackImage(id),
      types: [],
    };
  });

  return { pokemon, total: data.count };
}

export async function fetchPokemonByType(type: string): Promise<Pokemon[]> {
  const res = await fetch(`https://pokeapi.co/api/v2/type/${type}`);
  if (!res.ok) throw new Error('Failed to fetch by type');
  const data = await res.json();

  return data.pokemon
    .filter((entry: { pokemon: { name: string; url: string } }) => {
      const id = parseInt(entry.pokemon.url.split('/').filter(Boolean).pop()!);
      return id <= 1025;
    })
    .slice(0, 200)
    .map((entry: { pokemon: { name: string; url: string } }) => {
      const id = parseInt(entry.pokemon.url.split('/').filter(Boolean).pop()!);
      return {
        id,
        name: entry.pokemon.name,
        image: getFallbackImage(id),
        types: [type],
      };
    });
}
export async function fetchPokemonDetail(name: string): Promise<PokemonDetail> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  if (!res.ok) throw new Error('Failed to fetch Pokemon detail');
  const data = await res.json();

  return {
    id: data.id,
    name: data.name,
    image: getPokemonImage(data.id, data.sprites),
    types: data.types.map((t: { type: { name: string } }) => t.type.name),
    stats: data.stats.map((s: { stat: { name: string }; base_stat: number }) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
    abilities: data.abilities.map((a: { ability: { name: string } }) => a.ability.name),
    height: data.height,
    weight: data.weight,
    baseExperience: data.base_experience,
    moves: data.moves.slice(0, 6).map((m: { move: { name: string } }) => m.move.name),
  };
}

export async function searchPokemon(query: string): Promise<Pokemon | null> {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
    if (!res.ok) return null;
    const data = await res.json();
    return {
      id: data.id,
      name: data.name,
      image: getPokemonImage(data.id, data.sprites),
      types: data.types.map((t: { type: { name: string } }) => t.type.name),
    };
  } catch {
    return null;
  }
}