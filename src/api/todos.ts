import { Todo } from "../types/types";

export const fetchTodos = async (userId: number): Promise<Todo[]> => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}/todos`);

  if (!response.ok) {
    throw new Error("Failed to fetch TODOs");
  }

  return response.json();
};

// New function to update a TODO
export const updateTodo = async (todoId: number, completed: boolean): Promise<Todo> => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${todoId}`, {
    method: "PUT",
    body: JSON.stringify({
      completed: !completed,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to update TODO");
  }

  return response.json();
};
