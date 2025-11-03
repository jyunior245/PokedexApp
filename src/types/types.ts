export interface Pokemon {
  id: number;
  name: string;
  image: string;
  url: string;
}

export interface PokemonDetail {
  name: string;
  image: string;
  height: number;
  weight: number;
  types: string[];
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
}

export interface PokemonDetailResponse {
  id: number;
  name: string;
  sprites: { front_default: string };
  height: number;
  weight: number;
  types: { type: { name: string } }[];
}