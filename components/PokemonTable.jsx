import React from 'react';

export default function PokemonTable({
  pokemonList,
  loading,
  error,
  currentPage,
  totalCount,
  itemsPerPage,
  onPageChange,
  selectedPokemon,
  onSelectPokemon
}) {
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  // Derive "Sr. Number" based on the pagination and the list index
  const getSerialNumber = (index) => {
    return (currentPage - 1) * itemsPerPage + index + 1;
  };

  if (error) {
    return (
      <div className="flex-1 p-8 flex flex-col items-center justify-center text-red-400 bg-slate-900/40 rounded-b-xl">
        <svg className="w-12 h-12 mb-4 drop-shadow-[0_0_8px_rgba(248,113,113,0.5)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="font-semibold text-lg">{error}</p>
        <button 
          onClick={() => onPageChange(currentPage)} 
          className="mt-4 px-6 py-2 border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500/10 hover:border-red-400 transition-all font-medium"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[600px] justify-between">
      <div className="overflow-y-auto">
        <table className="min-w-full text-left border-collapse relative">
          <thead className="bg-slate-900/90 backdrop-blur-md sticky top-0 z-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.5)]">
            <tr>
              <th className="py-4 px-6 text-xs text-slate-400 uppercase tracking-widest font-bold border-b border-slate-800">
                Sr. Number
              </th>
              <th className="py-4 px-6 text-xs text-slate-400 uppercase tracking-widest font-bold border-b border-slate-800">
                Poke Name
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 relative">
            {loading && (
              <tr>
                <td colSpan="2" className="py-20 text-center">
                  <div className="inline-block animate-spin rounded-full h-10 w-10 border-[3px] border-slate-700 border-t-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
                  <p className="mt-4 text-cyan-400 font-medium tracking-widest animate-pulse text-sm">LOADING POKÉMON...</p>
                </td>
              </tr>
            )}
            {!loading && pokemonList.map((pokemon, index) => {
              const isSelected = selectedPokemon === pokemon.name;
              return (
                <tr 
                  key={pokemon.name} 
                  onClick={() => onSelectPokemon(pokemon.name)}
                  className={`
                    cursor-pointer transition-all duration-300 group relative
                    ${isSelected ? 'bg-cyan-900/30 border-l-4 border-cyan-400' : 'hover:bg-slate-800/50 border-l-4 border-transparent'}
                  `}
                >
                  <td className="py-4 px-6 text-sm text-slate-400 font-mono group-hover:text-cyan-300 transition-colors">
                    #{String(getSerialNumber(index)).padStart(3, '0')}
                  </td>
                  <td className="py-4 px-6 text-sm font-semibold text-slate-300 capitalize group-hover:text-white transition-colors flex items-center gap-3">
                    {pokemon.name}
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] ml-auto animate-pulse" />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-900/60 backdrop-blur-sm flex items-center justify-between">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          className="px-5 py-2.5 border border-slate-700/50 rounded-lg text-sm font-medium text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all focus:ring-2 focus:ring-cyan-500/50 focus:outline-none"
        >
          Previous
        </button>
        <div className="text-sm text-slate-400 font-medium font-mono">
          <span className="text-white">{currentPage}</span> <span className="text-slate-600">/</span> {totalPages > 0 ? totalPages : '-'}
        </div>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages || loading}
          className="px-5 py-2.5 border border-slate-700/50 rounded-lg text-sm font-medium text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all focus:ring-2 focus:ring-cyan-500/50 focus:outline-none"
        >
          Next
        </button>
      </div>
    </div>
  );
}
