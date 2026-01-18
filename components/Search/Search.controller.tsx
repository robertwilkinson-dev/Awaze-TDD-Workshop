'use client';

import { ChangeEvent, FC } from 'react';
import { useSearch } from '@/contexts';
import { SearchView } from './Search.view';

export const SearchController: FC = () => {
  const { updateQuery } = useSearch()

  const handleQueryChange = (e: ChangeEvent<HTMLInputElement>) => {
    updateQuery(e.target.value)
  }

  return (
    <SearchView
      handleSearchChange={handleQueryChange}
    />
  )
}
