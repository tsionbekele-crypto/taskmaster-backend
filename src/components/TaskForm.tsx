import React from 'react';
import { useDispatch } from 'react-redux';
import { useTaskForm } from '../hooks/useTaskForm';
import { createTask } from '../features/tasks/taskThunk';
import { AppDispatch } from '../app/store';
import { PlusCircle, Loader2, ListPlus } from 'lucide-react';
import { useState } from 'react';

export const TaskForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    title,
    description,
    error,
    handleTitleChange,
    handleDescriptionChange,
    validate,
    reset,
  } = useTaskForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      try {
        await dispatch(createTask({ title, description })).unwrap();
        reset();
      } catch (err) {
        console.error('Failed to save task:', err);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8">
      <div className="flex items-center gap-2 mb-4 text-gray-900">
        <ListPlus className="w-5 h-5 text-indigo-600" />
        <h2 className="font-bold tracking-tight">Create New Task</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="What needs to be done? (min 3 chars)"
            disabled={isSubmitting}
            className={`block w-full px-4 py-3 border rounded-xl focus:ring-4 transition-all outline-none text-sm ${
              error 
                ? 'border-red-200 focus:ring-red-50 focus:border-red-500' 
                : 'border-gray-200 focus:ring-indigo-50 focus:border-indigo-500'
            }`}
          />
          {error && <p className="mt-1 ml-1 text-xs text-red-500 font-medium">{error}</p>}
        </div>

        <div>
          <textarea
            value={description}
            onChange={(e) => handleDescriptionChange(e.target.value)}
            placeholder="Add some details... (optional)"
            rows={2}
            disabled={isSubmitting}
            className="block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none text-sm resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <PlusCircle size={18} />
              <span>Add Task</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
