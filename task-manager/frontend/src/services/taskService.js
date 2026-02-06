import api from './api';

export const taskService = {
  // Get all tasks
  getAllTasks: async (status = '') => {
    try {
      const params = status ? { status } : {};
      const response = await api.get('/tasks', { params });
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get task by ID
  getTaskById: async (id) => {
    try {
      const response = await api.get(`/tasks/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Create task
  createTask: async (taskData) => {
    try {
      const response = await api.post('/tasks', taskData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Update task
  updateTask: async (id, taskData) => {
    try {
      const response = await api.put(`/tasks/${id}`, taskData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Delete task
  deleteTask: async (id) => {
    try {
      const response = await api.delete(`/tasks/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get task statistics
  getTaskStats: async () => {
    try {
      const response = await api.get('/tasks/stats');
      return response;
    } catch (error) {
      throw error;
    }
  }
};