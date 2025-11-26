import { createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "../../layout/AppLayout";
import UsersPage from "../../pages/UserPage/UsersPage";
import UserTodosPage from "../../pages/TodosPage/TodosPage";
import NotFoundPage from "../../pages/NotFoundPage";
import ErrorPage from "../../pages/ErrorPage";
import { AppRoutes } from "../../types/types";

export const router = createBrowserRouter([
  {
    path: AppRoutes.Root,
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: AppRoutes.Root,
        element: <Navigate to={AppRoutes.Users} replace />,
      },
      {
        path: AppRoutes.Users,
        element: <UsersPage />,
      },
      {
        path: AppRoutes.UserTodos,
        element: <UserTodosPage />,
      },
      {
        path: AppRoutes.NotFound,
        element: <NotFoundPage />,
      },
    ],
  },
]);
