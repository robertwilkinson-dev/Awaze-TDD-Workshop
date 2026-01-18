import { screen, render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useDebounce, useSearchAPI } from '@/contexts/SearchContext/hooks';
import { SearchProvider, useSearch } from './SearchContext';


jest.mock('./hooks', () => ({
  useSearchAPI: jest.fn().mockReturnValue({
    data: null,
    error: null,
    pending: false
  }),
  useDebounce: jest.fn().mockReturnValue('pikachu')
}));

describe('SearchContext', () => {
  it('should render children', () => {
    render(<SearchProvider><p>pika</p></SearchProvider>)

    expect(screen.getByText('pika')).toBeInTheDocument();
  })
});

describe('useSearch', () => {
  const TestComponent = () => {
    const { data, error, pending, updateQuery } = useSearch();

    return (
      <div>
        <div data-testid="pending">{pending ? 'yes' : 'no'}</div>
        <div data-testid="error">{error ? error.message : 'none'}</div>
        <div data-testid="data">{data ? JSON.stringify(data) : 'null'}</div>

        <button onClick={() => updateQuery('pikachu')}>set</button>
      </div>
    );
  }

  const setup = () => {
    render(
      <SearchProvider>
        <TestComponent />
      </SearchProvider>)
  }

  beforeEach(() => {
    jest.clearAllMocks();
  })

  it('should return the expected values in a fresh context', () => {
    setup()

    expect(screen.getByTestId('pending')).toHaveTextContent('no')
    expect(screen.getByTestId('error')).toHaveTextContent('none')
    expect(screen.getByTestId('data')).toHaveTextContent('null')
  })

  it('call debouncedQuery when updateQuery is called', async () => {
    setup()

    const button = screen.getByRole('button')
    await userEvent.click(button)

    expect(useDebounce).toHaveBeenCalledTimes(2);
    expect(useDebounce).toHaveBeenNthCalledWith(1, '', 500);
    expect(useDebounce).toHaveBeenNthCalledWith(2, 'pikachu', 500);
  })

  it('should call updateQuery with the debounced value', async () => {
    (useDebounce as jest.Mock).mockReturnValue('debounced')
    setup()

    expect(useSearchAPI).toHaveBeenCalledTimes(1);
    expect(useSearchAPI).toHaveBeenCalledWith('debounced');
  })

  it('should return the expected values after updateQuery is called', async () => {
    (useSearchAPI as jest.Mock).mockReturnValue({
      data: { id: 1, name: 'pikachu', types: ['electric'], image: '/some-image.png' },
      error: null,
      pending: false
    })
    setup()

    expect(screen.getByTestId('pending')).toHaveTextContent('no')
    expect(screen.getByTestId('error')).toHaveTextContent('none')
    expect(screen.getByTestId('data')).toHaveTextContent('{"id":1,"name":"pikachu","types":["electric"],"image":"/some-image.png"}')
  })
})