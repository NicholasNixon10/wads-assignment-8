import React from 'react';
import TodoItem from './TodoItem';
import { useTodo } from '../context/TodoContext';

const TodoList = ({ filter = 'all' }) => {
  const { todos, loading, error } = useTodo();

  let filteredTodos = todos;

  if (filter === 'completed') {
    filteredTodos = todos.filter((todo) => todo.completed);
  } else if (filter === 'pending') {
    filteredTodos = todos.filter((todo) => !todo.completed);
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-gray-500">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-2"></div>
          Loading todos...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  if (filteredTodos.length === 0) {
    return (
      <div className="bg-blue-50 border-2 border-dashed border-blue-300 rounded-lg p-12 text-center">
        <svg className="w-16 h-16 text-blue-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="text-lg font-semibold text-blue-700 mb-2">
          {filter === 'completed' ? 'No completed todos' : filter === 'pending' ? 'No pending todos' : 'No todos yet'}
        </h3>
        <p className="text-blue-600">
          {filter === 'all' ? "Let's get started! Add your first todo." : 'Try adding a new todo or adjusting your filter.'}
        </p>
      </div>
    );
  }

  return (
    <div>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
