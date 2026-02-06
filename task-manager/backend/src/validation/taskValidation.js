const Joi = require('joi');
const { TASK_STATUS } = require('../utils/constants');

const taskCreateSchema = Joi.object({
  title: Joi.string()
    .min(3)
    .max(255)
    .required()
    .messages({
      'string.base': 'Title must be a string',
      'string.empty': 'Title cannot be empty',
      'string.min': 'Title must be at least 3 characters long',
      'string.max': 'Title cannot be longer than 255 characters',
      'any.required': 'Title is required'
    }),
  description: Joi.string()
    .allow('')
    .max(1000)
    .optional()
    .messages({
      'string.base': 'Description must be a string',
      'string.max': 'Description cannot be longer than 1000 characters'
    }),
  status: Joi.string()
    .valid(TASK_STATUS.PENDING, TASK_STATUS.IN_PROGRESS, TASK_STATUS.COMPLETED)
    .default(TASK_STATUS.PENDING)
    .messages({
      'any.only': 'Status must be either pending, in-progress, or completed'
    })
});

const taskUpdateSchema = Joi.object({
  title: Joi.string()
    .min(3)
    .max(255)
    .optional()
    .messages({
      'string.base': 'Title must be a string',
      'string.min': 'Title must be at least 3 characters long',
      'string.max': 'Title cannot be longer than 255 characters'
    }),
  description: Joi.string()
    .allow('')
    .max(1000)
    .optional()
    .messages({
      'string.base': 'Description must be a string',
      'string.max': 'Description cannot be longer than 1000 characters'
    }),
  status: Joi.string()
    .valid(TASK_STATUS.PENDING, TASK_STATUS.IN_PROGRESS, TASK_STATUS.COMPLETED)
    .optional()
    .messages({
      'any.only': 'Status must be either pending, in-progress, or completed'
    })
});

module.exports = {
  taskCreateSchema,
  taskUpdateSchema
};