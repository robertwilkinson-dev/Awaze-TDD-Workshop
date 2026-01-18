'use client'
import { createContext, FC, PropsWithChildren, useContext, useState } from 'react';
import { UseSearch } from '@/contexts/SearchContext/types';
import { useDebounce, useSearchAPI } from './hooks';

const SearchContext = createContext<UseSearch>({
  data: null,
  pending: false,
  error: null,
  updateQuery: () => {}
});

export const SearchProvider: FC<PropsWithChildren> = ({ children }) => {
  const [query, setQuery] = useState<string>('')
  const debouncedQuery = useDebounce(query, 500)
  const { data, pending, error } = useSearchAPI(debouncedQuery)

  const updateQuery = (newQuery: string) => {
    setQuery(newQuery)
  }

  return (
    <SearchContext.Provider
      value={{
        data,
        pending,
        error,
        updateQuery
      }}>
      {children}
    </SearchContext.Provider>
  )
}

export const useSearch = (): UseSearch => {
  const context = useContext(SearchContext)

  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider')
  }

  return context
}
