export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  length: number,
  role : "Admin" | "User";
};