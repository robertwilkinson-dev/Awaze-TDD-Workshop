import { pokemonClient } from '@/lib/pokemonClient';
import { getPokemonSearch } from '@/utils/pokemon/getPokemonSearch';

jest.mock('@/lib/pokemonClient');

describe('util | getPokemonSearch', () => {
  it('should call `pokemonClient.get`', async () => {
    (pokemonClient.get as jest.Mock).mockResolvedValue({});

    await getPokemonSearch('pikachu');

    expect(pokemonClient.get).toHaveBeenCalledWith('/pokemon/pikachu');
  });

  it('should propagate errors from pokemonClient.get', async () => {
    const error = new Error('Network error');

    (pokemonClient.get as jest.Mock).mockRejectedValue(error);

    await expect(getPokemonSearch('pikachu')).rejects.toThrow('Network error');

    expect(pokemonClient.get).toHaveBeenCalledWith('/pokemon/pikachu');
  });
});
