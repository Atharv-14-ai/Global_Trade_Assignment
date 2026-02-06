module.exports = {
  TASK_STATUS: {
    PENDING: 'pending',
    IN_PROGRESS: 'in-progress',
    COMPLETED: 'completed'
  },
  
  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500
  },
  
  ERROR_MESSAGES: {
    TASK_NOT_FOUND: 'Task not found',
    INVALID_INPUT: 'Invalid input data',
    SERVER_ERROR: 'Internal server error',
    VALIDATION_ERROR: 'Validation error'
  },
  
  SUCCESS_MESSAGES: {
    TASK_CREATED: 'Task created successfully',
    TASK_UPDATED: 'Task updated successfully',
    TASK_DELETED: 'Task deleted successfully'
  }
};