const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const validateRequest = require('../middleware/validateRequest');
const { taskCreateSchema, taskUpdateSchema } = require('../validation/taskValidation');

// GET /api/tasks - Get all tasks
router.get('/', taskController.getAllTasks);

// GET /api/tasks/stats - Get task statistics
router.get('/stats', taskController.getTaskStats);

// GET /api/tasks/:id - Get single task
router.get('/:id', taskController.getTask);

// POST /api/tasks - Create new task
router.post('/', validateRequest(taskCreateSchema), taskController.createTask);

// PUT /api/tasks/:id - Update task
router.put('/:id', validateRequest(taskUpdateSchema), taskController.updateTask);

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', taskController.deleteTask);

// DELETE /api/tasks - Delete all tasks (for testing)
router.delete('/', taskController.deleteAllTasks);

module.exports = router;