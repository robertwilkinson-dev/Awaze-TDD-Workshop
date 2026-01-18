'use client';

import { FC } from 'react';
import { PokemonCard } from '@/components/PokemonCard';
import { SearchResultsProps } from './types';

export const SearchResults: FC<SearchResultsProps> = ({ pokemon }) => (
  <div className="mt-12 space-y-6" data-testid="search-results">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-slate-800">
        Search Results
      </h2>
      <span className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full shadow-sm border border-slate-200">
        Found {pokemon.length || 0}
      </span>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {!!pokemon.length && pokemon.map(p => (
        <PokemonCard key={p.id} {...p} />
      ))}
    </div>
  </div>
);