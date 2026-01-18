import { FC } from 'react';
import Image from 'next/image';
import { PokemonCardProps } from './types';
import { POKEMON_TYPE_STYLES } from './poke-types-dict';



export const PokemonCard: FC<PokemonCardProps> = ({ id, name, types, image }) => (
  <article data-testid="pokemon-card" className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 border border-slate-200 flex">
    <div className="w-1/3 bg-orange-100 flex items-center justify-center p-4">
      <div className="w-16 h-16 bg-orange-400/20 rounded-full flex items-center justify-center text-2xl">
        <Image src={image} alt={`${name} sprite`} className="w-full h-full object-contain" width={96} height={96}/>
      </div>
    </div>
    <div className="w-2/3 p-4 flex flex-col justify-center">
      <span className="text-xs font-bold text-slate-400 uppercase">#{id}</span>
      <h3 className="text-xl font-bold text-slate-800 group-hover:text-red-600 transition-colors">
        {name}
      </h3>
      <div className="flex gap-2 mt-2">
        {types.map((type, index) => {
          const styles = POKEMON_TYPE_STYLES[type] ?? {
            bg: 'bg-gray-100',
            text: 'text-gray-700',
          }

          return (
            <span
              key={`type-${index}`}
              className={[
                'px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide',
                styles.bg,
                styles.text,
              ].join(' ')}
            >
              {type}
            </span>
          )
        })}
      </div>
    </div>
  </article>
)
