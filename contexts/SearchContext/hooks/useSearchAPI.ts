import { useQuery } from '@tanstack/react-query';
import { getPokemonSearch } from '@/utils/pokemon';
import { PokeAPIPokemon } from '@/types'
import { transformer } from '../transformers/transformer'
import { UseQuerySearchResult } from '../types';

export const useSearchAPI = (query: string): UseQuerySearchResult => {
  const enabled = !!query

  const { data, error, isPending: pending } = useQuery<PokeAPIPokemon | null, Error>({
    queryKey: [`/api/pokemon/search?name=${query}`],
    queryFn: () => getPokemonSearch(query).then(res => res.data),
    enabled,
    retry: false
  })

  return {
    pending: enabled ? pending : false,
    error,
    data: data ? transformer(data) : null
  }
};