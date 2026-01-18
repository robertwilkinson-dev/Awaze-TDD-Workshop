import { screen, render } from '@testing-library/react'
import { useSearch } from '@/contexts';
import { HomePageController } from './HomePage.controller';
import { HomePageView } from './HomePage.view';

jest.mock('./HomePage.view', () => ({
  HomePageView: jest.fn().mockReturnValue(<div data-testid="home-page">HomePageView</div>)
}))
jest.mock('@/contexts', () => ({
  ...jest.requireActual('@/contexts'),
  useSearch: jest.fn().mockReturnValue({ data: { id: 1, name: 'pikachu', types: [], image: '' } })
}))

const setup = () => {
  render(<HomePageController />)
}

describe('HomePage.controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  })

  it('should return the home page view', () => {
    setup()

    expect(screen.getByTestId('home-page')).toBeInTheDocument()
  })

  it('should pass any queried pokemon to the view as SearchResultsProps', () => {
    setup()

    expect(HomePageView).toHaveBeenCalledTimes(1);
    expect(HomePageView).toHaveBeenCalledWith(expect.objectContaining({
      searchResults: {
        pokemon: [{ id: 1, name: 'pikachu', types: [], image: '' }]
      }
    }), undefined)
  })

  it('should pass an empty SearchResultsProps.pokemon if no pokemon is queried', () =>  {
    (useSearch as jest.Mock).mockReturnValue({ data: null })

    setup()

    expect(HomePageView).toHaveBeenCalledTimes(1);
    expect(HomePageView).toHaveBeenCalledWith(expect.objectContaining({
      searchResults: { pokemon: [] }
    }), undefined)
  })
})