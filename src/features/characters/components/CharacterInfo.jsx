import { useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import { characterImages } from '../../../data/characterImages';

const CharacterInfo = ({ character }) => {
  const navigate = useNavigate();
  const { name, height, mass, gender, birth_year, url } = character;

  const id = url.split('/').filter(Boolean).pop();
  const imageData = characterImages[id];

  const imageUrl = typeof imageData === 'string' ? imageData : imageData?.src;
  const imagePosition = typeof imageData === 'object' ? imageData?.position : 'top';

  const fields = [
    { label: 'Altura', value: `${height} cm` },
    { label: 'Peso', value: `${mass} kg` },
    { label: 'Género', value: gender },
    { label: 'Año de nacimiento', value: birth_year },
  ];

  return (
    <div className="card bg-base-200 shadow-xl max-w-md mx-auto mt-8">
      <div className="h-64 flex items-center justify-center bg-base-300 overflow-hidden rounded-t-2xl">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
            style={{ objectPosition: imagePosition }}
          />
        ) : (
          <User size={80} className="text-primary" />
        )}
      </div>

      <div className="card-body">
        <h2 className="card-title text-2xl">{name}</h2>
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
  );
};

export default CharacterInfo;