import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">📋 TodoApp</h1>
          <div className="space-x-4">
            <Link
              to="/login"
              className="text-gray-700 hover:text-blue-600 font-semibold transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-semibold transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="text-white">
            <h2 className="text-5xl font-bold mb-4">Stay Organized</h2>
            <p className="text-xl mb-6">
              Manage your tasks efficiently with our beautiful and intuitive todo list application.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span>CRUD Operations</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span>OAuth and Email Authentication</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span>Responsive Design</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span>Real-time Sync</span>
              </div>
            </div>
            <Link
              to="/signup"
              className="inline-block mt-8 bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
            >
              Get Started Free
            </Link>
          </div>
          <div className="text-white text-center">
            <div className="text-6xl mb-4">📝</div>
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Your Tasks, Made Simple</h3>
              <p>
                Create, edit, and manage your todos with ease. Never miss a deadline with our
                intuitive interface and powerful features.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
