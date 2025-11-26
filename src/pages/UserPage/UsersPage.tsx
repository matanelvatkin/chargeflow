import { useUsersQuery } from "../../hooks/useUsersQuery";
import { useNavigate } from "react-router-dom";
import {
  UsersPageContainer,
  UsersHeader,
  UsersGrid,
  UserCard,
  UserName,
  UserUsername,
  UserEmail,
  ShowTodosButton,
} from "./styles";
import { useOpenTodos } from "../../utils/hellpers";

export default function UsersPage() {
  const { data: users, isLoading, isError, error } = useUsersQuery();
  const openTodos = useOpenTodos(); 

  if (isLoading) {
    return <div>Loading users...</div>;
  }

  if (isError) {
    return <div>Error: {(error as Error).message}</div>;
  }
  
  return (
    <UsersPageContainer>
      <UsersHeader>
        <h1>Users</h1>
        <p>Select a user to view their todos.</p>
      </UsersHeader>

      <UsersGrid>
        {users?.map((user) => (
          <UserCard key={user.id}>
            <div>
              <UserName>{user.name}</UserName>
              <UserUsername>@{user.username}</UserUsername>
              <UserEmail>{user.email}</UserEmail>
            </div>

            <ShowTodosButton
              onClick={() => openTodos(user)}
            >
              View todos
            </ShowTodosButton>
          </UserCard>
        ))}
      </UsersGrid>
    </UsersPageContainer>
  );
}
