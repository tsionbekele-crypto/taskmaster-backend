import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../app/store';
import { logout } from '../features/auth/authSlice';
import { LogOut, User, ShieldCheck, ListTodo } from 'lucide-react';

export const Navigation = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-700 transition-colors">
                <ListTodo className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">TaskMaster</span>
            </Link>
            
            {user?.role === 'admin' && (
              <div className="hidden sm:ml-8 sm:flex sm:space-x-4">
                <Link to="/admin/register" className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Register User
                </Link>
                <Link to="/admin/roles" className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Manage Roles
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600 mr-4">
              <div className="flex flex-col items-end">
                <span className="font-medium text-gray-900">Welcome, {user?.username}</span>
                <span className="text-xs flex items-center gap-1 opacity-75 capitalize">
                  {user?.role === 'admin' ? <ShieldCheck className="w-3 h-3 text-indigo-500" /> : <User className="w-3 h-3" />}
                  {user?.role}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-gray-50 text-gray-700 px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-100 transition-all active:scale-95"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
