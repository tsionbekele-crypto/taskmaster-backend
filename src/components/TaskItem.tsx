import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Task } from '../features/tasks/taskTypes';
import { updateTask, deleteTaskAsync, toggleTaskAsync } from '../features/tasks/taskThunk';
import { AppDispatch } from '../app/store';
import { Trash2, Edit2, CheckCircle2, Circle, X, Save, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TaskItemProps {
  task: any;
  key?: any;
}

export const TaskItem = ({ task }: TaskItemProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || '');

  const handleToggle = () => {
    dispatch(toggleTaskAsync(task));
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTaskAsync(task.id));
    }
  };

  const handleSave = async () => {
    if (editTitle.trim().length >= 3) {
      await dispatch(updateTask({ id: task.id, title: editTitle, description: editDesc }));
      setIsEditing(false);
    }
  };

  const isCompleted = task.status === 'completed';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={cn(
        "group bg-white p-5 rounded-2xl border transition-all duration-300",
        isCompleted ? "border-emerald-100 bg-emerald-50/20" : "border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-100"
      )}
    >
      <div className="flex gap-4">
        <button 
          onClick={handleToggle}
          className={cn(
            "mt-1 flex-shrink-0 transition-transform active:scale-90",
            isCompleted ? "text-emerald-500" : "text-gray-300 hover:text-indigo-400"
          )}
        >
          {isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} />}
        </button>

        <div className="flex-grow min-w-0">
          {isEditing ? (
            <div className="space-y-3">
              <input
                autoFocus
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full px-3 py-1.5 border border-indigo-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-100 text-sm font-medium"
              />
              <textarea
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                className="w-full px-3 py-1.5 border border-indigo-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-100 text-xs text-gray-600 resize-none"
                rows={2}
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700 transition-colors"
                >
                  <Save size={14} /> Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold hover:bg-gray-200 transition-colors"
                >
                  <X size={14} /> Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="relative">
              <h3 className={cn(
                "text-base font-semibold transition-all duration-300 truncate",
                isCompleted ? "text-gray-400 line-through" : "text-gray-900"
              )}>
                {task.title}
              </h3>
              {task.description && (
                <p className={cn(
                  "mt-1 text-sm text-gray-500 line-clamp-2",
                  isCompleted && "line-through opacity-50"
                )}>
                  {task.description}
                </p>
              )}
              <div className="mt-3 flex items-center gap-4 text-[10px] uppercase tracking-wider font-bold text-gray-400">
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {task.createdAt ? new Date(task.createdAt).toLocaleDateString() : 'Just now'}
                </span>
                <span className={cn(
                  "px-2 py-0.5 rounded-full border",
                  isCompleted ? "border-emerald-100 text-emerald-600" : "border-amber-100 text-amber-600"
                )}>
                  {task.status}
                </span>
              </div>
            </div>
          )}
        </div>

        {!isEditing && (
          <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
              title="Edit Task"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              title="Delete Task"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};
