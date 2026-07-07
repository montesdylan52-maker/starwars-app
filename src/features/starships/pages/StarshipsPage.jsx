import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { getStarships } from '../../characters/services/starwars.js';
import SkeletonCard from '../../../components/SkeletonCard.jsx';
import ErrorAlert from '../../../components/ErrorAlert.jsx';
import SearchBar from '../../../components/SearchBar.jsx';
import { shipImages } from '../../../data/shipImages';

const StarshipsPage = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const { data, isFetching, isError } = useQuery({
    queryKey: ['starships', page, search],
    queryFn: () => getStarships(page, search),
  });

  if (isError) return <ErrorAlert message="Error al cargar las naves." />;

  const rawStarships = data?.results || data?.result || [];
  const starships = rawStarships.map((s) => ({
    uid: s.uid,
    name: s.name || s.properties?.name || 'Sin nombre',
  }));

  const emptySlots = !isFetching && starships.length < 10
    ? Array.from({ length: 10 - starships.length })
    : [];

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-500/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative p-4">
        <h1 className="text-4xl font-bold text-center py-8">Naves de Star Wars</h1>

        <SearchBar search={search} setSearch={setSearch} />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {isFetching
            ? Array.from({ length: 10 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))
            : (
              <>
                {starships.map((ship, index) => {
                  const imageUrl = shipImages[ship.uid];
                  return (
                    <motion.div
                      key={ship.uid}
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
                            alt={ship.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Rocket size={56} className="text-primary" />
                        )}
                      </div>
                      <div className="card-body">
                        <h2 className="card-title text-lg">{ship.name}</h2>
                        <Link
                          to={`/starship/${ship.uid}`}
                          className="btn btn-sm btn-outline btn-primary mt-2 hover-glow"
                        >
                          Ver más
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
                {emptySlots.map((_, i) => (
                  <div key={`empty-${i}`} className="invisible" aria-hidden="true">
                    <SkeletonCard />
                  </div>
                ))}
              </>
            )}
        </div>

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
      </div>
    </div>
  );
};

export default StarshipsPage;