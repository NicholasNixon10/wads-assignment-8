import React, { useState } from 'react';
import { useTodo } from '../context/TodoContext';

const TodoItem = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '');
  const [error, setError] = useState('');
  const { updateTodo, deleteTodo, toggleTodo } = useTodo();

  const handleToggle = async () => {
    try {
      await toggleTodo(todo.id, todo.completed);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSave = async () => {
    if (!editTitle.trim()) {
      setError('Title cannot be empty');
      return;
    }

    try {
      await updateTodo(todo.id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
        dueDate: editDueDate || null,
      });
      setIsEditing(false);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await deleteTodo(todo.id);
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 mb-4 border-l-4 border-yellow-400">
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
            {error}
          </div>
        )}

        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded mb-2 focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none"
        />

        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          rows="2"
          className="w-full px-3 py-2 border border-gray-300 rounded mb-2 focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none"
        />

        <input
          type="date"
          value={editDueDate}
          onChange={(e) => setEditDueDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded mb-3 focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none"
        />

        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded transition duration-200"
          >
            Save
          </button>
          <button
            onClick={() => {
              setIsEditing(false);
              setEditTitle(todo.title);
              setEditDescription(todo.description || '');
              setEditDueDate(todo.dueDate || '');
            }}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 rounded transition duration-200"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 mb-4 border-l-4 transition duration-200 ${
        todo.completed
          ? 'border-green-400 bg-gray-50'
          : isOverdue
          ? 'border-red-400'
          : 'border-blue-400'
      }`}
    >
      {error && (
        <div className="mb-3 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
          {error}
        </div>
      )}

      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="mt-1 w-5 h-5 text-blue-500 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
        />

        <div className="flex-1 min-w-0">
          <h4
            className={`font-semibold text-lg ${
              todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
            }`}
          >
            {todo.title}
          </h4>

          {todo.description && (
            <p className={`text-sm mt-1 ${todo.completed ? 'text-gray-400' : 'text-gray-600'}`}>
              {todo.description}
            </p>
          )}

          <div className="flex items-center gap-3 mt-2 flex-wrap">
            {todo.dueDate && (
              <span
                className={`text-xs font-medium px-2 py-1 rounded ${
                  isOverdue
                    ? 'bg-red-100 text-red-700'
                    : todo.completed
                    ? 'bg-gray-200 text-gray-600'
                    : 'bg-blue-100 text-blue-700'
                }`}
              >
                📅 {formatDate(todo.dueDate)}
              </span>
            )}

            {todo.completed && (
              <span className="text-xs font-medium px-2 py-1 rounded bg-green-100 text-green-700">
                ✓ Completed
              </span>
            )}
          </div>

          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setIsEditing(true)}
              className="text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 font-semibold px-3 py-1 rounded transition duration-200"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="text-sm bg-red-100 hover:bg-red-200 text-red-700 font-semibold px-3 py-1 rounded transition duration-200"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
