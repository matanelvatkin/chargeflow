import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchTodos } from "../api/todos";
import { Todo } from "../types/types";

export const useTodos = (userId: number) => {
  const queryClient = useQueryClient();

  const updateTodoInCache = (todoId: number, updatedTodo: Partial<Todo>) => {
    queryClient.setQueryData(["todos", userId], (oldTodos: Todo[] | undefined) => {
      if (!oldTodos) return oldTodos;
      return oldTodos.map((todo) =>
        todo.id === todoId ? { ...todo, ...updatedTodo } : todo
      );
    });
  };

  const todosQuery = useQuery<Todo[], Error>({
    queryKey: ["todos", userId],
    queryFn: () => fetchTodos(userId),
    enabled: !!userId,
  });

  return { ...todosQuery, updateTodoInCache };
};