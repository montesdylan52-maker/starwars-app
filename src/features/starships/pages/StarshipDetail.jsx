import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Rocket } from 'lucide-react';
import { getStarshipById } from '../../characters/services/starwars.js';
import SkeletonCard from '../../../components/SkeletonCard.jsx';
import ErrorAlert from '../../../components/ErrorAlert.jsx';
import { shipImages } from '../../../data/shipImages';
import CommentSection from '../../comments/components/CommentSection.jsx';

const StarshipDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['starship', id],
    queryFn: () => getStarshipById(id),
  });

  if (isLoading) return <SkeletonCard />;
  if (isError) return <ErrorAlert message="Error al cargar la nave." />;

  const ship = data.result.properties;
  const imageUrl = shipImages[id];

  const fields = [
    { label: 'Modelo', value: ship.model },
    { label: 'Fabricante', value: ship.manufacturer },
    { label: 'Costo', value: ship.cost_in_credits },
    { label: 'Velocidad máxima', value: ship.max_atmosphering_speed },
    { label: 'Tripulación', value: ship.crew },
    { label: 'Pasajeros', value: ship.passengers },
  ];

  return (
    <>
      <div className="card bg-base-200 shadow-xl max-w-md mx-auto mt-8">
        <div className="h-64 flex items-center justify-center bg-base-300 overflow-hidden rounded-t-2xl">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={ship.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <Rocket size={80} className="text-primary" />
          )}
        </div>

        <div className="card-body">
          <h2 className="card-title text-2xl">{ship.name}</h2>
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

      <CommentSection characterId={`starship-${id}`} />
    </>
  );
};

export default StarshipDetail;