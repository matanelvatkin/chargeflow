import { FC } from "react";
import { useParams } from "react-router-dom";
import { useTodos } from "../../hooks/useTodos";
import { useFilterStore } from "../../store/filterStore";
import Filter from "../../components/Filter/Filter";
import {
  TodosPageContainer,
  TodosHeader,
  TodosTitle,
  TodosList,
  TodoCard,
  TodoCheckbox,
  TodoTitle,
} from "./styles";
import { useUserStore } from "../../store/userStore";

const UserTodosPage: FC = () => {
  const user = useUserStore((s) => s.selectUser);
  const { data: todos, isLoading, isError, error, updateTodoInCache } =
    useTodos(user?.id || 0);


  const hideCompleted = useFilterStore((s) => s.hideCompleted);

  const toggleTodoCompletion = async (todoId: number, completed: boolean) => {
    try {
      const updatedTodo = { completed: !completed };
      updateTodoInCache(todoId, updatedTodo);
    } catch (error) {
      console.error("Error updating TODO:", error);
    }
  };

  if (isLoading) {
    return <div>Loading TODOs...</div>;
  }

  if (isError) {
    return <div>Error: {(error as Error).message}</div>;
  }

  const filteredTodos = hideCompleted
    ? todos?.filter((todo) => !todo.completed)
    : todos;

  return (
    <TodosPageContainer>
      <TodosHeader>
        <TodosTitle>{user?.name} TODOS</TodosTitle>
        <Filter />
      </TodosHeader>

      <TodosList>
        {filteredTodos?.map((todo) => (
          <TodoCard
            key={todo.id}
            completed={todo.completed}
            onClick={() => toggleTodoCompletion(todo.id, todo.completed)}
          >
            <TodoCheckbox
              checked={todo.completed}
              onChange={() => toggleTodoCompletion(todo.id, todo.completed)}
            />
            <TodoTitle>{todo.title}</TodoTitle>
          </TodoCard>
        ))}
      </TodosList>
    </TodosPageContainer>
  );
};

export default UserTodosPage
