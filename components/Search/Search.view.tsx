import { FC } from 'react';
import { SearchViewProps } from './types'

export const SearchView: FC<SearchViewProps> = ({ handleSearchChange }) => (
  <>
    <div className="bg-white p-6 rounded-2xl shadow-xl border-b-4 border-slate-200">
      <label className="block space-y-2">
        <span className="text-slate-500 font-bold text-xs uppercase tracking-wider ml-1">
          Search by Species Name
        </span>
        <div className="relative group">
          <input
            type="text"
            onChange={handleSearchChange}
            placeholder="e.g. Charizard..."
            className="
                  w-full px-6 py-4 rounded-xl
                  border-2 border-slate-200 bg-slate-50
                  text-slate-800 font-bold text-lg placeholder-slate-400
                  outline-none transition-all duration-200
                  focus:border-red-500 focus:ring-4 focus:ring-red-500/10 focus:bg-white
                "
          />

          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-focus-within:text-red-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
          </div>
        </div>
      </label>
    </div>
  </>
)