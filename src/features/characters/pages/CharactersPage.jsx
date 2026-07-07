import { useCharacters } from '../hooks/useCharacters.js';
import CharacterCard from '../components/CharacterCard.jsx';
import SkeletonCard from '../../../components/SkeletonCard.jsx'
import { useState, useEffect } from 'react';
import SearchBar from '../../../components/SearchBar.jsx'
import { motion } from 'framer-motion';

const CharactersPage = () => {
  const [page, setPage] = useState(1);
  const [inputValue, setInputValue] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(inputValue);
    }, 400);

    return () => clearTimeout(timer);
  }, [inputValue]);

  const { data, isFetching, isError } = useCharacters(page, search);

  if (isError) return <h1>Algo salió mal</h1>;

  const results = search ? data?.result : data?.results;
  const emptySlots = !isFetching && results && results.length < 10
    ? Array.from({ length: 10 - results.length })
    : [];

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative">
        <h1 className="text-4xl font-bold text-center py-8">Personajes de Star Wars</h1>
        <SearchBar search={inputValue} setSearch={setInputValue} />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
          {isFetching
            ? Array.from({ length: 10 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))
            : (
              <>
                {results?.map((character, index) => (
                  <motion.div
                    key={character.uid || character.url}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24, delay: index * 0.05 }}
                    whileHover={{ scale: 1.03, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <CharacterCard
                      character={character.properties ? { ...character.properties, url: character.properties.url || character.url } : character}
                    />
                  </motion.div>
                ))}
                {emptySlots.map((_, i) => (
                  <div key={`empty-${i}`} className="invisible" aria-hidden="true">
                    <SkeletonCard />
                  </div>
                ))}
              </>
            )}
        </div>

        {!search && (
          <div className="flex justify-center items-center gap-4 p-4">
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={!data?.previous}
              className="btn btn-neutral disabled:opacity-40"
            >
              Anterior
            </button>
            <span className="self-center">Página {page} de {data?.total_pages}</span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={!data?.next}
              className="btn btn-neutral disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CharactersPage;