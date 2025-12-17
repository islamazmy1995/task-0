import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../types';

interface AuthState {
  user: User | null;
}

const loadUser = (): User | null => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: loadUser() } as AuthState,
  reducers: {
    register: (state, action: PayloadAction<{ name: string; email: string; password: string }>) => {
      const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (users.find((u: User) => u.email === action.payload.email)) {
        throw new Error('Email already exists');
      }
      
      const newUser: User = {
        id: Date.now().toString(),
        name: action.payload.name,
        email: action.payload.email,
        password: action.payload.password,
      };
      
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('user', JSON.stringify(newUser));
      
      state.user = newUser;
    },
    
    login: (state, action: PayloadAction<{ email: string; password: string }>) => {
      const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
      
      const user = users.find((u: User) => 
        u.email === action.payload.email && u.password === action.payload.password
      );
      
      if (!user) {
        throw new Error('Invalid credentials');
      }
      
      localStorage.setItem('user', JSON.stringify(user));
      
      state.user = user;
    },
    
    logout: (state) => {
      localStorage.removeItem('user');
      state.user = null;
    },
  },
});

export const { register, login, logout } = authSlice.actions;
export default authSlice.reducer;
