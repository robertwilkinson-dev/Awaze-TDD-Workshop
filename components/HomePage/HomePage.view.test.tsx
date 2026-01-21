import { render, screen } from '@testing-library/react'
import { HomePageView } from './HomePage.view';
import { HomePageViewProps } from './types';

jest.mock('../SearchResults/SearchResults', () => ({
  SearchResults: jest.fn().mockReturnValue(<div data-testid="search-results">SearchResults</div>)
}))
jest.mock('../Search/Search.controller', () => ({
  SearchController: jest.fn().mockReturnValue(<div data-testid="search">Search</div>)
}))

const setup = (props: HomePageViewProps) => {
  render(<HomePageView {...props} />)
}

describe('HomePage.view', () => {
  it('should render a homepage view', () => {
    setup({ searchResults: { pokemon: [] } })

    expect(screen.getByTestId('home-page')).toBeInTheDocument();
  })

  describe('search results', () => {
    it('should render a search results when searchResults has pokemon', () => {
      setup({ searchResults: { pokemon: [{ id: 1, name: 'pikachu', types: [], image: '/some-image.png' }] } })

      expect(screen.getByTestId('search-results')).toBeInTheDocument();
      expect(screen.queryByText(/start typing to see results.../i)).not.toBeInTheDocument();

    })

    it('should not render a search results when searchResults is empty', () => {
      setup({ searchResults: { pokemon: [] } })
      expect(screen.queryByTestId('search-results')).not.toBeInTheDocument();
      expect(screen.getByText(/start typing to see results.../i)).toBeInTheDocument();
    })
  })

});
