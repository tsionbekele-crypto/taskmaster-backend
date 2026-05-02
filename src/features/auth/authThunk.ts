import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { User, UserRole } from './authTypes';
import { logout } from './authSlice';

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: { username: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', credentials);
      const { user, token } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      return { user, token };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async (data: { username: string; password: string; role: UserRole }, { rejectWithValue }) => {
    try {
      await api.post('/auth/register', data);
      return { success: true };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
  }
);

export const fetchUsers = createAsyncThunk(
  'auth/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/auth/users');
      return response.data as User[];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch users');
    }
  }
);

export const promoteUser = createAsyncThunk(
  'auth/promoteUser',
  async (userId: string, { rejectWithValue }) => {
    try {
      await api.put(`/auth/promote/${userId}`);
      return userId;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to promote user');
    }
  }
);

export const loadUserFromStorage = createAsyncThunk(
  'auth/loadUser',
  async () => {
    const token = localStorage.getItem('token');
    const userJson = localStorage.getItem('user');
    if (token && userJson) {
      return { token, user: JSON.parse(userJson) as User };
    }
    throw new Error('No user found in storage');
  }
);
