export type Geo = {
  lat: string;
  lng: string;
};

export type Address = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
};

export type Company = {
  name: string;
  catchPhrase: string;
  bs: string;
};

export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
};

export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export enum Theme {
  LIGHT = "light",
  DARK = "dark",
}

export enum AppRoutes {
  Root = "/",
  Users = "/users",
  UserTodos = "/users/:userId/todos",
  NotFound = "*",
}

