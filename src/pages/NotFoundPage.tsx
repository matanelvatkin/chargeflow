import { FC } from "react";
import { Link } from "react-router-dom";
import { AppRoutes } from "../types/types";

const NotFoundPage: FC = () => (
  <>
    <h1>404 - Not found</h1>
    <p>The page you are looking for does not exist.</p>
    <Link to={AppRoutes.Users}>Go to users</Link>
  </>
);

export default NotFoundPage;