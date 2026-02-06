import React, { createContext, useState, useContext, useCallback } from 'react';
import { taskService } from '../services/taskService';

const TaskContext = createContext();

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);

  const fetchTasks = useCallback(async (status = '') => {
    setLoading(true);
    setError(null);
    try {
      const response = await taskService.getAllTasks(status);
      setTasks(response.data?.tasks || []);
      return response;
    } catch (err) {
      setError(err.message || 'Failed to fetch tasks');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTaskStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await taskService.getTaskStats();
      setStats(response.data?.stats || null);
      return response;
    } catch (err) {
      setError(err.message || 'Failed to fetch task statistics');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const addTask = useCallback(async (taskData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await taskService.createTask(taskData);
      // Refresh tasks after adding
      await fetchTasks();
      return response;
    } catch (err) {
      setError(err.message || 'Failed to create task');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchTasks]);

  const updateTask = useCallback(async (id, taskData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await taskService.updateTask(id, taskData);
      // Update local state
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === id ? { ...task, ...taskData } : task
        )
      );
      return response;
    } catch (err) {
      setError(err.message || 'Failed to update task');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await taskService.deleteTask(id);
      // Remove from local state
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
      return response;
    } catch (err) {
      setError(err.message || 'Failed to delete task');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getTaskById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await taskService.getTaskById(id);
      return response;
    } catch (err) {
      setError(err.message || 'Failed to fetch task');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    tasks,
    stats,
    loading,
    error,
    fetchTasks,
    fetchTaskStats,
    addTask,
    updateTask,
    deleteTask,
    getTaskById,
    clearError
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
