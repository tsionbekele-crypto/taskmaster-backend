import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks } from '../features/tasks/taskThunk';
import { RootState, AppDispatch } from '../app/store';
import { TaskItem } from './TaskItem';
import { TaskListLoading } from './TaskListLoading';
import { Pagination } from './Pagination';
import { AlertCircle, FolderOpen } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

export const TaskList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, loading, error, statusFilter, search, pagination } = useSelector(
    (state: RootState) => state.tasks
  );

  useEffect(() => {
    dispatch(fetchTasks({ 
      page: pagination.page, 
      status: statusFilter, 
      search: search 
    }));
  }, [dispatch, pagination.page, statusFilter, search]);

  if (loading && tasks.length === 0) {
    return <TaskListLoading />;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-100 p-6 rounded-2xl flex flex-col items-center gap-2 text-center text-red-700">
        <AlertCircle size={32} />
        <h3 className="font-bold">Something went wrong</h3>
        <p className="text-sm opacity-90">{error}</p>
        <button 
          onClick={() => dispatch(fetchTasks({ page: pagination.page, status: statusFilter, search }))}
          className="mt-2 px-4 py-2 bg-red-100 hover:bg-red-200 rounded-lg text-xs font-bold transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout">
        {tasks.length > 0 ? (
          tasks.map((task: any) => <TaskItem key={task.id} task={task} />)
        ) : (
          <div className="bg-white border border-dashed border-gray-200 p-12 rounded-3xl flex flex-col items-center justify-center text-center text-gray-400">
            <div className="bg-gray-50 p-4 rounded-full mb-4">
              <FolderOpen size={48} className="text-gray-300" />
            </div>
            <h3 className="font-bold text-gray-900">No tasks found</h3>
            <p className="text-sm max-w-xs mt-1">
              {search || statusFilter !== 'all' 
                ? "Try adjusting your filters or search terms to find what you're looking for." 
                : "Your task list is empty. Time to be productive and add some tasks!"}
            </p>
          </div>
        )}
      </AnimatePresence>

      {pagination.totalPages > 1 && <Pagination />}
    </div>
  );
};
