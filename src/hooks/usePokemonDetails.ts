import { useState, useEffect } from 'react';
import api from '../utils/api';
import { PokemonDetail, PokemonDetailResponse } from '../types/types';

const usePokemonDetail = (id: number | undefined) => {
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const response = await api.get<PokemonDetailResponse>(`pokemon/${id}/`);
        setPokemon({
          name: response.data.name,
          image: response.data.sprites.front_default,
          height: response.data.height,
          weight: response.data.weight,
          types: response.data.types.map((type) => type.type.name),
        });
      } catch (err) {
        setError('Erro ao carregar detalhes. Tente novamente.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchDetail();
  }, [id]);

  return { pokemon, loading, error };
};

export default usePokemonDetail;