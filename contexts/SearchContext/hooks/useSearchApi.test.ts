import { renderHook, waitFor } from '@testing-library/react';
import { createReactQueryWrapper } from '@/tanstack-test-wrapper';
import { getPokemonSearch } from '@/utils/pokemon';
import { transformer } from '../transformers/transformer';
import { useSearchAPI } from './useSearchAPI';

jest.mock('@/utils/pokemon', () => ({
  getPokemonSearch: jest.fn().mockResolvedValue({ data: { some: 'data' } })
}))
jest.mock('../transformers/transformer', () => ({
  transformer: jest.fn().mockReturnValue({
    id: 1,
    name: 'pikachu',
    types: ['electric'],
    image: '/some-image.png',
  })
}))

const setup = (query: string) => {
  const wrapper = createReactQueryWrapper()

  return renderHook(() => useSearchAPI(query), {
    wrapper
  });
}

describe('useSearchApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  })

  describe('pending', () => {
    it('should return null when they query is an empty string', async () => {
      const { result } = setup('');

      expect(result.current.data).toBeNull();
      expect(result.current.error).toBeNull();
      expect(result.current.pending).toBeFalsy();
    })

    it('should return pending when there is an active query', async () => {
      const { result } = setup('pikachu');

      expect(result.current.pending).toBeTruthy();
      expect(result.current.error).toBeNull();
      expect(result.current.data).toBeNull();
    })

    it('should not be pending when the query has settled', async () => {
      const { result } = setup('pikachu');

      await waitFor(() => expect(result.current.data).toEqual({
        id: 1,
        name: 'pikachu',
        types: ['electric'],
        image: '/some-image.png',
      }))
      expect(result.current.pending).toBeFalsy();
      expect(result.current.error).toBeNull();
    })
  })

  describe('data', () => {
    it('should call the transformer when a query is successful', async () => {
      const { result } = setup('pikachu');

      await waitFor(() => expect(result.current.data).toEqual({
        id: 1,
        name: 'pikachu',
        types: ['electric'],
        image: '/some-image.png',
      }))

      expect(transformer).toHaveBeenCalledTimes(1);
      expect(transformer).toHaveBeenCalledWith({ some: 'data' });
    })

    it('should return null when there is no data', async () => {
      (getPokemonSearch as jest.Mock).mockResolvedValue({ data: null })
      const { result } = setup('some-query');

      await waitFor(() => expect(result.current.pending).toBeFalsy())
      expect(result.current.data).toBeNull();
    })
  })

  describe('error', () => {
    it('should return null when there is no error', async () => {
      const { result } = setup('pikachu');

      await waitFor(() => expect(result.current.error).toBeNull())
    })

    it('should return an error when there is one', async () => {
      (getPokemonSearch as jest.Mock).mockRejectedValue(new Error('some error'))
      const { result } = setup('pikachu');

      await waitFor(() => expect(result.current.error).toEqual(new Error('some error')))
    })
  })
});