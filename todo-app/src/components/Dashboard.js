import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTodo } from '../context/TodoContext';
import AddTodoForm from './AddTodoForm';
import TodoList from './TodoList';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { getStats } = useTodo();
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const stats = getStats();

  const handleLogout = async () => {
    try {
      setError('');
      await logout();
      navigate('/login');
    } catch (err) {
      setError('Failed to log out');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                📋 My Todos
              </h1>
              <p className="text-gray-600 mt-1">
                Welcome, <span className="font-semibold">{user?.displayName || user?.email}</span>
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-lg transition duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg shadow-md p-6 text-white">
            <div className="text-3xl font-bold">{stats.total}</div>
            <div className="text-blue-100 text-sm font-semibold">Total Todos</div>
          </div>

          <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-lg shadow-md p-6 text-white">
            <div className="text-3xl font-bold">{stats.completed}</div>
            <div className="text-green-100 text-sm font-semibold">Completed</div>
          </div>

          <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg shadow-md p-6 text-white">
            <div className="text-3xl font-bold">{stats.pending}</div>
            <div className="text-orange-100 text-sm font-semibold">Pending</div>
          </div>
        </div>

        {/* Add Todo Form */}
        <AddTodoForm />

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-300">
          {[
            { value: 'all', label: 'All' },
            { value: 'pending', label: 'Pending' },
            { value: 'completed', label: 'Completed' },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-4 py-2 font-semibold transition duration-200 ${
                filter === tab.value
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <TodoList filter={filter} />
      </main>
    </div>
  );
};

export default Dashboard;
