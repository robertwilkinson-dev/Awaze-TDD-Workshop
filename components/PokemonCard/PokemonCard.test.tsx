import { screen , render } from '@testing-library/react';
import { PokemonCardProps } from './types'
import { PokemonCard } from './PokemonCard';

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src }: { src: string }) => <img src={src} />
}))

const mockPokemon: PokemonCardProps = { name: 'pikachu', id: 25, image: '/mock-image', types: ['electric'] }

const setup = (props: PokemonCardProps) => {
  render(<PokemonCard {...props} />)
}

describe('PokemonCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  })

  it('should render a PokemonCard', () => {
    setup(mockPokemon);

    expect(screen.getByTestId('pokemon-card')).toBeInTheDocument();
  })

  it('should render the pokemon name', () => {
    setup(mockPokemon);

    expect(screen.getByText(mockPokemon.name)).toBeInTheDocument();
  })

  it('should render the pokemon id', () => {
    setup(mockPokemon);

    expect(screen.getByText(`#${mockPokemon.id}`)).toBeInTheDocument();
  })

  it('should render the pokemon image', () => {
    setup(mockPokemon);

    expect(screen.getByRole('img')).toHaveAttribute('src', mockPokemon.image);
  })

  it('should render the pokemon types', () => {
    setup(mockPokemon);

    mockPokemon.types.forEach(type => {
      expect(screen.getByText(type)).toBeInTheDocument();
    })
  })
});