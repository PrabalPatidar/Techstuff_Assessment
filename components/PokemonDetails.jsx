import React, { useState, useEffect } from 'react';

export default function PokemonDetails({ pokemonName }) {
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [activeTypeUrl, setActiveTypeUrl] = useState(null);
  const [activeTypeName, setActiveTypeName] = useState(null);
  const [typeData, setTypeData] = useState(null);
  const [typeLoading, setTypeLoading] = useState(false);
  const [typeError, setTypeError] = useState(null);

  // Fetch Pokemon base details
  useEffect(() => {
    if (!pokemonName) {
      setPokemonData(null);
      setActiveTypeUrl(null);
      setActiveTypeName(null);
      return;
    }

    const fetchPokemonDetails = async () => {
      setLoading(true);
      setError(null);
      setPokemonData(null);
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        if (!response.ok) {
          throw new Error('Failed to fetch Pokémon details');
        }
        const data = await response.json();
        setPokemonData(data);
        
        // Auto-select the first type tab
        if (data.types && data.types.length > 0) {
          setActiveTypeName(data.types[0].type.name);
          setActiveTypeUrl(data.types[0].type.url);
        } else {
          setActiveTypeUrl(null);
          setActiveTypeName(null);
        }
      } catch (err) {
        setError(err.message || 'Error loading details');
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonDetails();
  }, [pokemonName]);

  // Fetch specific Type details when tab changes
  useEffect(() => {
    if (!activeTypeUrl) {
      setTypeData(null);
      return;
    }

    const fetchTypeDetails = async () => {
      setTypeLoading(true);
      setTypeError(null);
      setTypeData(null);
      try {
        const response = await fetch(activeTypeUrl);
        if (!response.ok) {
          throw new Error('Failed to fetch Type details');
        }
        const data = await response.json();
        setTypeData(data);
      } catch (err) {
        setTypeError(err.message || 'Error loading type data');
      } finally {
        setTypeLoading(false);
      }
    };

    fetchTypeDetails();
  }, [activeTypeUrl]);

  if (!pokemonName) {
    return (
      <div className="h-full min-h-[600px] flex flex-col items-center justify-center bg-slate-900/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-800/80 border-dashed text-slate-500 p-8 text-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-fuchsia-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
        <svg className="w-20 h-20 mb-6 text-slate-700/50 drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        <p className="text-xl font-bold text-slate-400 tracking-wide">No Target Locked</p>
        <p className="mt-2 text-sm text-slate-500 max-w-xs font-medium">Initialize selection from the roster to access full tactical telemetry.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="h-full min-h-[600px] flex flex-col items-center justify-center bg-slate-900/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-800/80">
        <div className="relative">
          <div className="absolute inset-0 bg-cyan-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-[4px] border-slate-800/50 border-t-cyan-400 relative z-10 shadow-[0_0_20px_rgba(34,211,238,0.6)]"></div>
        </div>
        <p className="mt-6 text-cyan-400 font-bold tracking-widest text-sm animate-pulse">DECRYPTING DATA...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full min-h-[600px] flex flex-col items-center justify-center bg-slate-900/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-red-500/20 text-red-400 p-6 text-center shadow-[0_0_30px_rgba(248,113,113,0.1)]">
        <svg className="w-16 h-16 mb-4 drop-shadow-[0_0_12px_rgba(248,113,113,0.6)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="font-bold text-xl tracking-wide">{error}</p>
        <p className="mt-2 text-sm text-red-500/70">Connection interrupted. Please try again.</p>
      </div>
    );
  }

  if (!pokemonData) return null;

  return (
    <div className="flex flex-col h-full bg-slate-900/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-800/80 overflow-hidden relative">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900/40 via-indigo-900/40 to-purple-900/40 p-8 text-white flex flex-col items-center justify-center relative border-b border-slate-700/50">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-5 right-6 text-cyan-400/80 font-mono text-xl font-bold tracking-widest bg-cyan-950/40 px-3 py-1 rounded-md border border-cyan-800/50">
          #{String(pokemonData.id).padStart(3, '0')}
        </div>
        
        <div className="w-40 h-40 relative flex items-center justify-center mb-6 group">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-fuchsia-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
          <div className="w-full h-full bg-slate-900/50 rounded-full flex items-center justify-center backdrop-blur-md p-4 shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-slate-700/50 relative z-10 transition-transform duration-500 group-hover:scale-110">
            <img 
              src={pokemonData.sprites?.other?.['official-artwork']?.front_default || pokemonData.sprites?.front_default} 
              alt={pokemonData.name}
              className="w-full h-full object-contain filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>
        
        <h2 className="text-4xl font-extrabold capitalize tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-fuchsia-300 drop-shadow-sm mb-3">
          {pokemonData.name}
        </h2>
        
        <div className="flex gap-6 text-sm font-semibold text-slate-300 font-mono bg-slate-950/50 px-6 py-2 rounded-full border border-slate-700/50 shadow-inner">
          <p className="flex items-center gap-2"><span className="text-cyan-400">HT:</span> {pokemonData.height / 10}m</p>
          <div className="w-px h-4 bg-slate-700"></div>
          <p className="flex items-center gap-2"><span className="text-fuchsia-400">WT:</span> {pokemonData.weight / 10}kg</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800/80 overflow-x-auto bg-slate-950/50 backdrop-blur-md">
        {pokemonData.types.map((typeSlot) => {
          const isSelected = activeTypeName === typeSlot.type.name;
          return (
            <button
              key={typeSlot.type.name}
              onClick={() => {
                setActiveTypeName(typeSlot.type.name);
                setActiveTypeUrl(typeSlot.type.url);
              }}
              className={`
                flex-1 py-4 px-6 text-sm font-bold uppercase tracking-widest transition-all duration-300 outline-none relative overflow-hidden group
                ${isSelected 
                  ? 'text-cyan-300 bg-slate-800/40' 
                  : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/20'}
              `}
            >
              {isSelected && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
              )}
              {typeSlot.type.name}
            </button>
          );
        })}
      </div>

      {/* Type Data Content */}
      <div className="flex-1 p-8 bg-slate-900/30 min-h-[250px] relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-900/0 to-slate-900/0 pointer-events-none"></div>
        
        {typeLoading && (
          <div className="flex flex-col items-center justify-center h-full text-cyan-500/70 relative z-10">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-[3px] border-slate-700 border-t-cyan-500 mb-4 shadow-[0_0_15px_rgba(6,182,212,0.3)]"></div>
            <p className="text-xs font-bold tracking-widest font-mono uppercase animate-pulse">Scanning {activeTypeName} Specs...</p>
          </div>
        )}

        {typeError && !typeLoading && (
          <div className="flex flex-col items-center justify-center h-full text-red-400 relative z-10">
            <p className="font-bold tracking-wide">{typeError}</p>
          </div>
        )}

        {typeData && !typeLoading && (
          <div className="grid grid-cols-2 gap-6 h-full items-center relative z-10">
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 text-center transform hover:-translate-y-1 hover:bg-slate-800/60 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_30px_rgba(34,211,238,0.15)] group">
              <div className="text-cyan-500/50 group-hover:text-cyan-400 mb-4 transition-colors">
                <svg className="w-10 h-10 mx-auto drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                </svg>
              </div>
              <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 mb-2 drop-shadow-sm font-mono">{typeData.game_indices.length}</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Game Indices</p>
            </div>
            
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 text-center transform hover:-translate-y-1 hover:bg-slate-800/60 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_30px_rgba(217,70,239,0.15)] group">
              <div className="text-fuchsia-500/50 group-hover:text-fuchsia-400 mb-4 transition-colors">
                <svg className="w-10 h-10 mx-auto drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 mb-2 drop-shadow-sm font-mono">{typeData.moves.length}</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Moves</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
