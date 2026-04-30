import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc,
  orderBy,
} from 'firebase/firestore';
import { db } from '../firebase/config';

const TodoContext = createContext();

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};

export const TodoProvider = ({ children }) => {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Listen to todos in real-time
  useEffect(() => {
    if (!user) {
      setTodos([]);
      return;
    }

    setLoading(true);
    const q = query(
      collection(db, 'todos'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const todosData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTodos(todosData);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error('Error fetching todos:', err);
        const errorMessage = err.code ? `${err.code}: ${err.message}` : err.message || 'Failed to load todos';
        setError(errorMessage);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user]);

  // Add todo
  const addTodo = async (title, description = '', dueDate = null) => {
    try {
      setError(null);
      
      if (!title.trim()) {
        throw new Error('Title cannot be empty');
      }

      const docRef = await addDoc(collection(db, 'todos'), {
        userId: user.uid,
        title: title.trim(),
        description: description.trim(),
        completed: false,
        dueDate: dueDate,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      return docRef.id;
    } catch (err) {
      const errorMessage = err.message || 'Failed to add todo';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Update todo
  const updateTodo = async (id, updates) => {
    try {
      setError(null);
      const todoRef = doc(db, 'todos', id);
      
      await updateDoc(todoRef, {
        ...updates,
        updatedAt: new Date(),
      });
    } catch (err) {
      const errorMessage = 'Failed to update todo';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      setError(null);
      await deleteDoc(doc(db, 'todos', id));
    } catch (err) {
      const errorMessage = 'Failed to delete todo';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Toggle todo completion
  const toggleTodo = async (id, completed) => {
    await updateTodo(id, { completed: !completed });
  };

  // Get stats
  const getStats = () => {
    return {
      total: todos.length,
      completed: todos.filter((t) => t.completed).length,
      pending: todos.filter((t) => !t.completed).length,
    };
  };

  const value = {
    todos,
    loading,
    error,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    getStats,
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};
