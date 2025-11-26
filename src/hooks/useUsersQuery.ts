import { useQuery } from '@tanstack/react-query';
import type { User } from '../types/types';
import { fetchUsers } from '../api/users';

export const useUsersQuery = () => {
  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 1000 * 60,
  });
};
