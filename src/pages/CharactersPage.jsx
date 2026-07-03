import { useCharacters } from '../hooks/useCharacters';
import CharacterCard from '../components/CharacterCard.jsx'
import SkeletonCard from '../components/SkeletonCard.jsx'
import { useState, useMemo } from 'react';
import SearchBar from '../components/SearchBar.jsx'

const CharactersPage = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useCharacters(page);

  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return data?.results.filter((character) =>
      character.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);

  if (isLoading) return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {Array.from({ length: 10 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
  if (isError) return <h1>Algo salió mal</h1>;

  return (
    <>
      <h1 className="text-4xl font-bold text-center py-8">Personajes de Star Wars</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {filtered.map((character) => (
          <CharacterCard key={character.url} character={character} />
        ))}
      </div>

      <div className="flex justify-center gap-4 p-4">
        <button
          onClick={() => setPage((p) => p - 1)}
          disabled={!data?.previous}
          className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-40"
        >
          Anterior
        </button>
        <span className="self-center">Página {page} de {data?.total_pages}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={!data?.next}
          className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-40"
        >
          Siguiente
        </button>
      </div>
    </>
  );
};

export default CharactersPage;