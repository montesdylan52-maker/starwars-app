const CharacterCard = ({ character }) => {
  return (
    <div className="bg-gray-800 text-white rounded-lg p-4">
      <h2 className="text-xl font-bold">{character.name}</h2>
    </div>
  );
};

export default CharacterCard;