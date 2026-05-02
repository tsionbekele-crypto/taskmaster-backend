import { useDispatch, useSelector } from 'react-redux';
import { setSearch, setStatusFilter } from '../features/tasks/taskSlice';
import { RootState, AppDispatch } from '../app/store';
import { Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export const TaskFilter = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { search, statusFilter } = useSelector((state: RootState) => state.tasks);
  const [localSearch, setLocalSearch] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearch(localSearch));
    }, 300);
    return () => clearTimeout(timer);
  }, [localSearch, dispatch]);

  const handleClear = () => {
    setLocalSearch('');
    dispatch(setSearch(''));
  };

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'pending' },
    { label: 'Completed', value: 'completed' },
  ] as const;

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
      <div className="relative flex-grow group">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-600 transition-colors">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          placeholder="Search items..."
          className="block w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none text-sm bg-gray-50/50"
        />
        {localSearch && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => dispatch(setStatusFilter(f.value))}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              statusFilter === f.value
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
};
