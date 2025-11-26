import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";
import { AppRoutes, User } from "../types/types";

export const buildUserTodosRoute = (id: number) =>
  AppRoutes.UserTodos.replace(":userId", String(id));

export const useOpenTodos = () => {
  const setUser = useUserStore((state) => state.setUser);
  const navigate = useNavigate();

  return (user: User) => {
    setUser(user);
    navigate(buildUserTodosRoute(user.id));
  };
};