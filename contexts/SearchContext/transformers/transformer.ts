import { PokeAPIPokemon } from '@/types';
import { SearchTransformerResult } from '../types';

export const transformer = (data: PokeAPIPokemon): SearchTransformerResult => ({
  id: data.id,
  name: data.name,
  types: data.types.map(type => type.type.name),
  image: data.sprites.front_default,
})