'use client';

import { NextPage } from 'next';
import { useSearch } from '@/contexts';
import { HomePageView } from './HomePage.view'

export const HomePageController: NextPage = () => {
  const { data: queriedPokemon } = useSearch()

  return (
    <HomePageView
      searchResults={{
        pokemon: queriedPokemon ? [queriedPokemon] : []
      }}
    />
  )
}