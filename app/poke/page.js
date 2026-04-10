import React from 'react';
import PokemonExplorer from '@/components/PokemonExplorer';

export const metadata = {
  title: 'Pokémon Data Explorer',
};

export default function PokePage() {
  return (
    <div className="container mx-auto px-4 py-12 lg:py-20 relative z-10 w-full">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-blue-400 to-cyan-400 drop-shadow-sm tracking-tight">
          Pokédex Next
        </h1>
        <p className="text-slate-400 text-lg md:text-xl font-medium tracking-wide max-w-2xl mx-auto">
          Explore the Pokémon universe with speed and elegance.
        </p>
      </div>

      <PokemonExplorer />
    </div>
  );
}
