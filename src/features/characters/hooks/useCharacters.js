import { useQuery } from '@tanstack/react-query';
import { getCharacters } from '../services/starwars';

export const useCharacters = (page, search = '') => {
  return useQuery({
    queryKey: ['characters', page, search],
    queryFn: () => getCharacters(page, search),
  });
};