import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../app/store';
import { setPage } from '../features/tasks/taskSlice';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Pagination = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { pagination } = useSelector((state: RootState) => state.tasks);

  const handlePageChange = (newPage: number) => {
    dispatch(setPage(newPage));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex items-center justify-between mt-8 px-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
      <div className="flex flex-1 justify-between sm:hidden">
        <button
          onClick={() => handlePageChange(pagination.page - 1)}
          disabled={!pagination.hasPrevPage}
          className="relative inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-30"
        >
          Previous
        </button>
        <button
          onClick={() => handlePageChange(pagination.page + 1)}
          disabled={!pagination.hasNextPage}
          className="relative ml-3 inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-30"
        >
          Next
        </button>
      </div>
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-900">Page {pagination.page}</span> of{' '}
            <span className="font-semibold text-gray-900">{pagination.totalPages}</span>
          </p>
        </div>
        <div>
          <nav className="isolate inline-flex -space-x-px gap-2" aria-label="Pagination">
            <button
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={!pagination.hasPrevPage}
              className="inline-flex items-center px-3 py-2 text-gray-400 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400"
            >
              <ChevronLeft size={20} />
            </button>
            
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
                className={`relative inline-flex items-center px-4 py-2 text-sm font-bold rounded-xl transition-all ${
                  p === pagination.page
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 scale-110'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={!pagination.hasNextPage}
              className="inline-flex items-center px-3 py-2 text-gray-400 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400"
            >
              <ChevronRight size={20} />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
};
