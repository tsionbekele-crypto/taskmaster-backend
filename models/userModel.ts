import pool from '../db/pool';
import { v4 as uuidv4 } from 'uuid';

export interface User {
  id: string;
  username: string;
  password?: string;
  role: 'admin' | 'user';
  created_at?: string;
}

export const getAllUsers = async () => {
  const { rows } = await pool.query('SELECT id, username, role, created_at FROM users ORDER BY created_at DESC');
  return rows;
};

export const findUserByUsername = async (username: string) => {
  const { rows } = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
  return rows[0] || null;
};

export const findUserById = async (id: string) => {
  const { rows } = await pool.query('SELECT id, username, role, created_at FROM users WHERE id = $1', [id]);
  return rows[0] || null;
};

export const createUser = async (userData: User) => {
  const { username, password, role } = userData;
  const id = uuidv4();
  const { rows } = await pool.query(
    'INSERT INTO users (id, username, password, role) VALUES ($1, $2, $3, $4) RETURNING id, username, role, created_at',
    [id, username, password, role]
  );
  return rows[0];
};

export const updateUserRole = async (userId: string, role: string) => {
  const { rows } = await pool.query(
    'UPDATE users SET role = $1 WHERE id = $2 RETURNING id, username, role',
    [role, userId]
  );
  return rows[0] || null;
};
