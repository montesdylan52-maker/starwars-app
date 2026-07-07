import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getCharacterById } from '../services/starwars';
import LoadingSpinner from '../../../components/LoadingSpinner';
import ErrorAlert from '../../../components/ErrorAlert';
import CharacterInfo from '../components/CharacterInfo';
import CommentSection from '../../comments/components/CommentSection';

const CharacterDetail = () => {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['character', id],
    queryFn: () => getCharacterById(id),
  });

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorAlert message="Error al cargar el personaje." />;

  return (
    <>
      <CharacterInfo character={data.result.properties} />
      <CommentSection characterId={id} characterName={data.result.properties.name} />
    </>
  );
};

export default CharacterDetail;