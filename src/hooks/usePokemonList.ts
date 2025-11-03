import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Pokemon, PokemonListResponse, PokemonDetailResponse } from '../types/types';

const usePokemonList = (offset: number = 0, limit: number = 20) => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [nextUrl, setNextUrl] = useState<string | null>(null);

  const fetchPokemons = async (url: string = `pokemon/?offset=${offset}&limit=${limit}`) => {
    try {
      setLoading(true);
      const response = await api.get<PokemonListResponse>(url);
      const results = response.data.results;

      const detailedPokemons: Pokemon[] = await Promise.all(
        results.map(async (pokemon) => {
          const detailResponse = await api.get<PokemonDetailResponse>(pokemon.url);
          return {
            id: detailResponse.data.id,
            name: pokemon.name,
            image: detailResponse.data.sprites.front_default,
            url: pokemon.url,
          };
        })
      );

      setPokemons((prev) => [...prev, ...detailedPokemons]);
      setNextUrl(response.data.next);
    } catch (err) {
      setError('Erro ao carregar Pokémons. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemons();
  }, [offset, limit]);

  const loadMore = () => {
    if (nextUrl && !loading) {
      fetchPokemons(nextUrl);
    }
  };

  return { pokemons, loading, error, loadMore };
};

export default usePokemonList;