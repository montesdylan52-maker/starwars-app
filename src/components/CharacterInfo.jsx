import { Link } from 'react-router-dom';

const CharacterInfo = ({ character }) => {
  const { name, height, mass, gender, birth_year } = character;

  const fields = [
    { label: 'Altura', value: `${height} cm` },
    { label: 'Peso', value: `${mass} kg` },
    { label: 'Género', value: gender },
    { label: 'Año de nacimiento', value: birth_year },
  ];

  return (
    <div className="card bg-base-200 shadow-xl max-w-md mx-auto mt-8">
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
          <Link to="/" className="btn btn-primary btn-sm">Volver</Link>
        </div>
      </div>
    </div>
  );
};

export default CharacterInfo;