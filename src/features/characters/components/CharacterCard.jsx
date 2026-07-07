import { User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { characterImages } from '../../../data/characterImages';

const CharacterCard = ({ character }) => {
  const id = character.url.split('/').filter(Boolean).pop();
  const imageData = characterImages[id];

  const imageUrl = typeof imageData === 'string' ? imageData : imageData?.src;
  const imagePosition = typeof imageData === 'object' ? imageData?.position : 'top';

  return (
    <div className="card bg-base-100 shadow-md hover-glow">
      <div className="h-80 flex items-center justify-center bg-base-200 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={character.name}
            className="w-full h-full object-cover"
            style={{ objectPosition: imagePosition }}
          />
        ) : (
          <User size={56} className="text-primary" />
        )}
      </div>
      <div className="card-body p-4">
        <h2 className="card-title text-base">{character.name}</h2>
        <Link to={`/character/${id}`} className="btn btn-sm btn-outline btn-primary mt-2 hover-glow">
          Ver más
        </Link>
      </div>
    </div>
  );
};

export default CharacterCard;