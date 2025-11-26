import { FC } from "react";
import { UserContainer, UserName, UserDetails, ShowButton } from "./styles";

interface UserProps {
  username: string;
  name: string;
  onShowTodos: () => void;
}

const UserComponent: FC<UserProps> = ({ username, name, onShowTodos }) => {

  return (
    <>
      <UserContainer>
        <UserName>{username}</UserName>
        <UserDetails>{name}</UserDetails>
        <ShowButton onClick={onShowTodos}>Show TODOs</ShowButton>
      </UserContainer>
    </>
  );
};

export default UserComponent;