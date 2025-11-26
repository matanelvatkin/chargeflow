import { useQuery } from '@tanstack/react-query';
import { fetchTodos } from '../api/todos';
import type { Todo } from '../types/types';

export const useTodosQuery = (userId:number) => {
    return useQuery<Todo[]>({
        queryKey: ['todos', userId],
        queryFn: () => fetchTodos(userId),
        staleTime: 1000 * 60,
    });
};