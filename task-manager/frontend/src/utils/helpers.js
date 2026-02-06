export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'pending':
      return 'bg-warning text-dark';
    case 'in-progress':
      return 'bg-primary text-white';
    case 'completed':
      return 'bg-success text-white';
    default:
      return 'bg-secondary text-white';
  }
};

export const validateTaskForm = (taskData) => {
  const errors = {};

  if (!taskData.title || taskData.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters long';
  }

  if (taskData.title && taskData.title.length > 255) {
    errors.title = 'Title cannot exceed 255 characters';
  }

  if (taskData.description && taskData.description.length > 1000) {
    errors.description = 'Description cannot exceed 1000 characters';
  }

  return errors;
};