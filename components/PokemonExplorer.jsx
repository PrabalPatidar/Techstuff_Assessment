"use client";

import React, { useState, useEffect } from 'react';
import PokemonTable from './PokemonTable';
import PokemonDetails from './PokemonDetails';

export default function PokemonExplorer() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pokemonList, setPokemonList] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  const ITEMS_PER_PAGE = 20;

  useEffect(() => {
    fetchPokemonList(currentPage);
  }, [currentPage]);

  const fetchPokemonList = async (page) => {
    setLoading(true);
    setError(null);
    try {
      const offset = (page - 1) * ITEMS_PER_PAGE;
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${ITEMS_PER_PAGE}`);
      if (!response.ok) {
        throw new Error('Failed to fetch Pokémon data');
      }
      const data = await response.json();
      setPokemonList(data.results);
      setTotalCount(data.count);
    } catch (err) {
      setError(err.message || 'An error occurred while fetching data');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setSelectedPokemon(null);
    setCurrentPage(newPage);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full max-w-7xl mx-auto items-stretch">
      {/* Left Column: Table */}
      <div className="w-full lg:w-1/2 flex flex-col bg-slate-900/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-800/80 overflow-hidden relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-fuchsia-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        <div className="p-6 border-b border-slate-800/80 bg-slate-900/40 relative z-10 flex flex-col">
          <h2 className="text-2xl font-bold text-slate-100 tracking-wide mb-1 flex items-center gap-2">
            <svg className="w-6 h-6 text-fuchsia-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
            Pokémon Roster
          </h2>
          <p className="text-sm text-slate-400">Select a Pokémon to view its details</p>
        </div>
        
        <div className="relative z-10 flex-1 flex flex-col">
          <PokemonTable 
            pokemonList={pokemonList}
            loading={loading}
            error={error}
            currentPage={currentPage}
            totalCount={totalCount}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={handlePageChange}
            selectedPokemon={selectedPokemon}
            onSelectPokemon={setSelectedPokemon}
          />
        </div>
      </div>

      {/* Right Column: Details */}
      <div className="w-full lg:w-1/2 flex flex-col h-full">
        <PokemonDetails pokemonName={selectedPokemon} />
      </div>
    </div>
  );
}
