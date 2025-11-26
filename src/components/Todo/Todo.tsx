import { FC } from "react";
import { TodoContainer, TodoTitle, Checkbox } from "./styles";

interface TodoProps {
  title: string;
  completed: boolean;
  onToggle: () => void;
}

const Todo: FC<TodoProps> = ({ title, completed, onToggle }) => {
  return (
    <TodoContainer>
      <Checkbox type="checkbox" checked={completed} onChange={onToggle} />
      <TodoTitle>{title}</TodoTitle>
    </TodoContainer>
  );
};

export default Todo;
