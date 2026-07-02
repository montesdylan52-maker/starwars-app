import { useQuery } from '@tanstack/react-query';
import { getCharacters } from '../services/starwars';

export const useCharacters = () => {
  return useQuery({
    queryKey: ['characters'],
    queryFn: getCharacters,
  });
};