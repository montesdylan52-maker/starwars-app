import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Globe } from 'lucide-react';
import { getPlanetById } from '../../characters/services/starwars.js';
import SkeletonCard from '../../../components/SkeletonCard.jsx';
import ErrorAlert from '../../../components/ErrorAlert.jsx';
import { planetImages } from '../../../data/planetImages';
import CommentSection from '../../comments/components/CommentSection.jsx';

const PlanetDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['planet', id],
    queryFn: () => getPlanetById(id),
  });

  if (isLoading) return <SkeletonCard />;
  if (isError) return <ErrorAlert message="Error al cargar el planeta." />;

  const planet = data.result.properties;
  const imageUrl = planetImages[id];

  const fields = [
    { label: 'Clima', value: planet.climate },
    { label: 'Terreno', value: planet.terrain },
    { label: 'Población', value: planet.population },
    { label: 'Diámetro', value: `${planet.diameter} km` },
    { label: 'Período de rotación', value: `${planet.rotation_period} hs` },
    { label: 'Período orbital', value: `${planet.orbital_period} días` },
  ];

  return (
    <>
      <div className="card bg-base-200 shadow-xl max-w-md mx-auto mt-8">
        <div className="h-64 flex items-center justify-center bg-base-300 overflow-hidden rounded-t-2xl">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={planet.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <Globe size={80} className="text-primary" />
          )}
        </div>

        <div className="card-body">
          <h2 className="card-title text-2xl">{planet.name}</h2>
          <div className="divider my-2"></div>

          <div className="grid grid-cols-2 gap-4">
            {fields.map(({ label, value }) => (
              <div key={label}>
                <p className="text-sm text-base-content/60">{label}</p>
                <p className="font-semibold">{value}</p>
              </div>
            ))}
          </div>

          <div className="card-actions justify-end mt-4">
            <button onClick={() => navigate(-1)} className="btn btn-primary btn-sm">
              Volver
            </button>
          </div>
        </div>
      </div>

      <CommentSection characterId={`planet-${id}`} />
    </>
  );
};

export default PlanetDetail;