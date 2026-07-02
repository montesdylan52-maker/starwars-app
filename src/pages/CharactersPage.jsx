import { useCharacters } from '../hooks/useCharacters';
import CharacterCard from '../components/CharacterCard.jsx'
import SkeletonCard from '../components/SkeletonCard.jsx'
import { useState } from 'react';
import SearchBar from '../components/SearchBar.jsx'

const CharactersPage = () => {
  const { data, isLoading, isError } = useCharacters();

  const [search, setSearch]=useState('');

  const filtered = data?.results.filter((character)=>
   character.name.toLowerCase().includes(search.toLowerCase()) 
  );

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
    <h1 className="text-2xl font-bold p-4">Personajes de Star Wars</h1>
    <SearchBar search={search} setSearch={setSearch} />
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {filtered.map((character) => (
        <CharacterCard key={character.url} character={character} />
      ))}
    </div>
  </>
);
};

export default CharactersPage;