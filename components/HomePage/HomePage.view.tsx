import { FC } from 'react';
import { SearchResults, Search } from '@/components'
import { HomePageViewProps } from './types';

export const HomePageView: FC<HomePageViewProps> = ({ searchResults }) => (
  <div data-testid="home-page" className="min-h-screen bg-slate-100 pb-20">
    <header className="bg-red-600 pb-24 pt-12 shadow-lg relative overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
          Pokédex
        </h1>
        <p className="text-red-100 mt-2 font-medium text-lg opacity-90">
          Find your favorite pokemon
        </p>
      </div>
    </header>

    <main className="container mx-auto px-4 -mt-8 relative z-20 max-w-2xl">
      <Search />

      {!!searchResults.pokemon.length && (
        <SearchResults {...searchResults} />
      )}

      {!searchResults.pokemon.length && (
        <div className="mt-12 text-center p-12 bg-white/50 border-2 border-dashed border-slate-300 rounded-xl">
          <p className="text-slate-400 font-medium">Start typing to see results...</p>
        </div>
      )}
    </main>
  </div>
)
