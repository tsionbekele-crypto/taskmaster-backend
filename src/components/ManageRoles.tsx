import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../app/store';
import { fetchUsers, promoteUser } from '../features/auth/authThunk';
import { ShieldCheck, User as UserIcon, ArrowUpCircle, Loader2, Users } from 'lucide-react';
import { motion } from 'motion/react';

export const ManageRoles = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { users, loading } = useSelector((state: RootState) => state.auth);
  const [isPromoting, setIsPromoting] = useState<string | null>(null);

  useEffect(() => {
    if (users.length === 0) {
      dispatch(fetchUsers());
    }
  }, [dispatch, users.length]);

  const handlePromote = async (userId: string) => {
    if (confirm('Are you sure you want to promote this user to Admin?')) {
      setIsPromoting(userId);
      try {
        await dispatch(promoteUser(userId)).unwrap();
      } finally {
        setIsPromoting(null);
      }
    }
  };

  const regularUsers = users.filter((u) => u.role === 'user');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-50 p-2 rounded-xl">
              <Users className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Manage Roles</h1>
              <p className="text-sm text-gray-500">Monitor and promote users in your organization</p>
            </div>
          </div>
          {loading && <Loader2 className="w-6 h-6 animate-spin text-indigo-200" />}
        </div>

        <div className="divide-y divide-gray-50">
          {users.map((user) => (
            <div key={user.id} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${user.role === 'admin' ? 'bg-indigo-100' : 'bg-gray-100'}`}>
                  {user.role === 'admin' ? (
                    <ShieldCheck className="w-6 h-6 text-indigo-600" />
                  ) : (
                    <UserIcon className="w-6 h-6 text-gray-500" />
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{user.username}</h3>
                  <p className="text-xs text-gray-400 font-mono">{user.id}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
                  user.role === 'admin' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'bg-gray-100 text-gray-500'
                }`}>
                  {user.role}
                </div>

                {user.role === 'user' && (
                  <button
                    onClick={() => handlePromote(user.id)}
                    disabled={isPromoting === user.id}
                    className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-4 py-2 rounded-xl text-sm font-bold transition-all active:scale-95 disabled:opacity-50"
                  >
                    {isPromoting === user.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <ArrowUpCircle size={16} />
                        Promote to Admin
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
