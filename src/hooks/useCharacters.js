import { useQuery } from '@tanstack/react-query';
import { getCharacters } from '../services/starwars';

export const useCharacters = (page) => {
  return useQuery({
    queryKey: ['characters', page],
    queryFn: () => getCharacters(page),
  });
};