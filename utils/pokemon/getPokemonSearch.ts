import { AxiosResponse } from 'axios'
import { PokeAPIPokemon } from '@/types';
import { pokemonClient } from '@/lib/pokemonClient';

export const getPokemonSearch = (query: string): Promise<AxiosResponse<PokeAPIPokemon>> =>
  pokemonClient.get(`/pokemon/${query}`)
