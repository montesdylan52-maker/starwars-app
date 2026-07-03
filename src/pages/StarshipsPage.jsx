import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getStarships } from '../services/starwars';
import SkeletonCard from '../components/SkeletonCard.jsx';
import ErrorAlert from '../components/ErrorAlert';

const StarshipsPage = () => {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['starships', page],
    queryFn: () => getStarships(page),
  });

  if (isLoading) return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {Array.from({ length: 10 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
  if (isError) return <ErrorAlert message="Error al cargar las naves." />;

  const starships = data.results;

  return (
    <div className="p-4">
      <h1 className="text-4xl font-bold text-center py-8">Naves de Star Wars</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {starships.map((ship) => (
          <div key={ship.uid} className="card bg-base-200 shadow-md">
            <div className="card-body">
              <h2 className="card-title text-lg">{ship.name}</h2>
            </div>
          </div>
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
    </div>
  );
};

export default StarshipsPage;