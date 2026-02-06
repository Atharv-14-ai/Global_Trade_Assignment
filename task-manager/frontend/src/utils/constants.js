export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';
export const API_TIMEOUT = parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000;

export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed'
};

export const TASK_STATUS_LABELS = {
  [TASK_STATUS.PENDING]: 'Pending',
  [TASK_STATUS.IN_PROGRESS]: 'In Progress',
  [TASK_STATUS.COMPLETED]: 'Completed'
};

export const TASK_STATUS_COLORS = {
  [TASK_STATUS.PENDING]: 'warning',
  [TASK_STATUS.IN_PROGRESS]: 'primary',
  [TASK_STATUS.COMPLETED]: 'success'
};

export const TASK_STATUS_ICONS = {
  [TASK_STATUS.PENDING]: '⏳',
  [TASK_STATUS.IN_PROGRESS]: '⚡',
  [TASK_STATUS.COMPLETED]: '✅'
};