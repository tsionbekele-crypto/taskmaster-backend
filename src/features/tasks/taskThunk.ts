import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { Task, Pagination } from './taskTypes';
import { logout } from '../auth/authSlice';

interface FetchTasksParams {
  page: number;
  limit?: number;
  status?: string;
  search?: string;
}

const handleUnauthorized = (dispatch: any) => {
  dispatch(logout());
};

export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (params: FetchTasksParams, { dispatch, rejectWithValue }) => {
    try {
      const { page, limit = 10, status = 'all', search = '' } = params;
      const response = await api.get('/tasks', {
        params: { page, limit, status, search }
      });
      return response.data as { tasks: Task[]; pagination: Pagination };
    } catch (error: any) {
      if (error.response?.status === 401) handleUnauthorized(dispatch);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch tasks');
    }
  }
);

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (data: { title: string; description?: string }, { dispatch, rejectWithValue }) => {
    try {
      const response = await api.post('/tasks', data);
      return response.data as Task;
    } catch (error: any) {
      if (error.response?.status === 401) handleUnauthorized(dispatch);
      return rejectWithValue(error.response?.data?.message || 'Failed to create task');
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async (data: Partial<Task> & { id: number | string }, { dispatch, rejectWithValue }) => {
    try {
      const { id, ...updates } = data;
      const response = await api.put(`/tasks/${id}`, updates);
      return response.data as Task;
    } catch (error: any) {
      if (error.response?.status === 401) handleUnauthorized(dispatch);
      return rejectWithValue(error.response?.data?.message || 'Failed to update task');
    }
  }
);

export const deleteTaskAsync = createAsyncThunk(
  'tasks/deleteTask',
  async (id: number | string, { dispatch, rejectWithValue }) => {
    try {
      await api.delete(`/tasks/${id}`);
      return id;
    } catch (error: any) {
      if (error.response?.status === 401) handleUnauthorized(dispatch);
      return rejectWithValue(error.response?.data?.message || 'Failed to delete task');
    }
  }
);

export const toggleTaskAsync = createAsyncThunk(
  'tasks/toggleTask',
  async (task: Task, { dispatch, rejectWithValue }) => {
    try {
      const newStatus = task.status === 'pending' ? 'completed' : 'pending';
      const response = await api.put(`/tasks/${task.id}`, { status: newStatus });
      return response.data as Task;
    } catch (error: any) {
      if (error.response?.status === 401) handleUnauthorized(dispatch);
      return rejectWithValue(error.response?.data?.message || 'Failed to toggle task');
    }
  }
);
