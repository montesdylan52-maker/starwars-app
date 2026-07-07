import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { planetImages } from '../../../data/planetImages';
import { getPlanets } from '../../characters/services/starwars.js';
import SkeletonCard from '../../../components/SkeletonCard.jsx';
import ErrorAlert from '../../../components/ErrorAlert';
import SearchBar from '../../../components/SearchBar.jsx';

const PlanetsPage = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const { data, isLoading, isError } = useQuery({
    queryKey: ['planets', page, search],
    queryFn: () => getPlanets(page, search),
  });

  if (isError) return <ErrorAlert message="Error al cargar los planetas." />;

  const rawPlanets = data?.results || data?.result || [];
  const planets = rawPlanets.map((p) => ({
    uid: p.uid,
    name: p.name || p.properties?.name || 'Sin nombre',
  }));

  return (
    <div className="p-4">
      <h1 className="text-4xl font-bold text-center py-8">Planetas de Star Wars</h1>

      <SearchBar search={search} setSearch={setSearch} />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {planets.map((planet, index) => {
            const imageUrl = planetImages[planet.uid];
            return (
              <motion.div
                key={planet.uid}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24, delay: index * 0.05 }}
                whileHover={{ scale: 1.03, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
                whileTap={{ scale: 0.98 }}
                className="card bg-base-200 shadow-md hover-glow"
              >
                <div className="h-40 flex items-center justify-center bg-base-300 overflow-hidden">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={planet.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Globe size={56} className="text-primary" />
                  )}
                </div>
                <div className="card-body">
                  <h2 className="card-title text-lg">{planet.name}</h2>
                  <Link
                    to={`/planet/${planet.uid}`}
                    className="btn btn-sm btn-outline btn-primary mt-2 hover-glow"
                  >
                    Ver más
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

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

export default PlanetsPage;