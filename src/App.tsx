import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from './app/store';
import { loadUserFromStorage } from './features/auth/authThunk';

// Components
import { Login } from './components/Login';
import { AppLayout } from './components/AppLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { TaskFilter } from './components/TaskFilter';
import { RegisterUser } from './components/RegisterUser';
import { ManageRoles } from './components/ManageRoles';

const Dashboard = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
    <div className="lg:col-span-4">
      <div className="sticky top-24">
        <TaskForm />
      </div>
    </div>
    <div className="lg:col-span-8">
      <TaskFilter />
      <TaskList />
    </div>
  </div>
);

export default function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    dispatch(loadUserFromStorage());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout><Outlet /></AppLayout>}>
            <Route index element={<Dashboard />} />
            
            {/* Admin Only Routes */}
            <Route element={<ProtectedRoute requiredRole="admin" />}>
              <Route path="/admin/register" element={<RegisterUser />} />
              <Route path="/admin/roles" element={<ManageRoles />} />
            </Route>
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
