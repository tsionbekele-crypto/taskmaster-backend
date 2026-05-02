import pool from '../db/pool';
import { v4 as uuidv4 } from 'uuid';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'completed';
  user_id: string;
  created_at?: string;
  updated_at?: string;
}

export const getAllTasks = async (search: string | null = null, status: string | null = null) => {
  let query = 'SELECT * FROM tasks WHERE 1=1';
  const values: any[] = [];
  let idx = 1;

  if (search) {
    query += ` AND LOWER(title) LIKE $${idx}`;
    values.push(`%${search.toLowerCase()}%`);
    idx++;
  }

  if (status && status !== 'all') {
    query += ` AND status = $${idx}`;
    values.push(status);
    idx++;
  }

  query += ' ORDER BY created_at DESC';
  const { rows } = await pool.query(query, values);
  return rows;
};

export const findTaskById = async (id: string) => {
  const { rows } = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
  return rows[0] || null;
};

export const createTask = async (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
  const { title, description, status, user_id } = taskData;
  const id = uuidv4();
  const { rows } = await pool.query(
    'INSERT INTO tasks (id, title, description, status, user_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [id, title, description, status || 'pending', user_id]
  );
  return rows[0];
};

export const updateTask = async (taskId: string, updates: Partial<Task>) => {
  const fields = Object.keys(updates);
  if (fields.length === 0) return null;

  let query = 'UPDATE tasks SET ';
  const values: any[] = [];
  
  fields.forEach((field, i) => {
    query += `${field} = $${i + 1}${i === fields.length - 1 ? '' : ', '}`;
    values.push((updates as any)[field]);
  });

  query += `, updated_at = CURRENT_TIMESTAMP WHERE id = $${fields.length + 1} RETURNING *`;
  values.push(taskId);

  const { rows } = await pool.query(query, values);
  return rows[0] || null;
};

export const deleteTask = async (taskId: string) => {
  await pool.query('DELETE FROM tasks WHERE id = $1', [taskId]);
  return true;
};
