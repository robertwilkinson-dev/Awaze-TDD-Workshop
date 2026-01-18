import { render, screen } from '@testing-library/react'
import { SearchResultsProps } from '@/components/SearchResults/types';
import { PokemonCard } from '@/components/PokemonCard';
import { SearchResults } from './SearchResults';

jest.mock('@/components/PokemonCard', () => ({
  PokemonCard: jest.fn().mockReturnValue(<div data-testid="card">POKEMON CARD</div>)
}))

const mockPokemon: SearchResultsProps['pokemon'] = [
  { name: 'pikachu', id: 25, image: '/mock-image', types: ['electric'] }
];

const setup = ({ pokemon }: SearchResultsProps) => {
  render(<SearchResults pokemon={pokemon} />);
}

describe('SearchResults', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  })

  it('should render a SearchResults', () => {
    setup({ pokemon: [] })

    expect(screen.getByTestId('search-results')).toBeInTheDocument();
  })

  it('should should the number of pokemon passed', () => {
    setup({ pokemon: mockPokemon });

    expect(screen.findByText(/found 1/i));
  })

  it('should render a Card for each pokemon passed', () => {
    setup({ pokemon: mockPokemon });

    expect(screen.getAllByTestId('card')).toHaveLength(mockPokemon.length);
  })

  it('should pass the correct props to the Card', () => {
    setup({ pokemon: mockPokemon });

    expect(PokemonCard).toHaveBeenCalledTimes(mockPokemon.length);
    expect(PokemonCard).toHaveBeenCalledWith(mockPokemon[0], undefined);
  })
})