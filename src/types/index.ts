export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface Contact {
  id: string;
  userId: string;
  name: string;
  phone: string;
}
