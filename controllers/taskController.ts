import { Request, Response, NextFunction } from 'express';
import * as TaskModel from '../models/taskModel';

export const getTasks = async (req: any, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);

    let allTasks = await TaskModel.getAllTasks(search as string, status as string);

    // Filter by user_id if not admin
    if (req.user.role !== 'admin') {
      allTasks = allTasks.filter((t: any) => t.user_id === req.user.id);
    }

    const totalItems = allTasks.length;
    const startIndex = (pageNum - 1) * limitNum;
    const paginatedTasks = allTasks.slice(startIndex, startIndex + limitNum);

    res.status(200).json({
      tasks: paginatedTasks,
      pagination: {
        page: pageNum,
        limit: limitNum,
        totalItems,
        totalPages: Math.ceil(totalItems / limitNum),
        hasNextPage: startIndex + limitNum < totalItems,
        hasPrevPage: pageNum > 1
      }
    });
  } catch (err) {
    next(err);
  }
};

export const createTaskHandler = async (req: any, res: Response, next: NextFunction) => {
  try {
    const { title, description } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const newTask = await TaskModel.createTask({
      title,
      description,
      status: 'pending',
      user_id: req.user.id
    });

    res.status(201).json(newTask);
  } catch (err) {
    next(err);
  }
};

export const updateTaskHandler = async (req: any, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    
    const task = await TaskModel.findTaskById(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Authorization: Owner or Admin
    if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const updatedTask = await TaskModel.updateTask(id, { title, description, status });
    res.status(200).json(updatedTask);
  } catch (err) {
    next(err);
  }
};

export const deleteTaskHandler = async (req: any, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const task = await TaskModel.findTaskById(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Authorization: Owner or Admin
    if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await TaskModel.deleteTask(id);
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (err) {
    next(err);
  }
};
