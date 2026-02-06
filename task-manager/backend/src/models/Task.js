const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const { TASK_STATUS } = require('../utils/constants');

const Task = sequelize.define('Task', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notNull: {
        msg: 'Title is required'
      },
      notEmpty: {
        msg: 'Title cannot be empty'
      },
      len: {
        args: [3, 255],
        msg: 'Title must be between 3 and 255 characters'
      }
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
    defaultValue: ''
  },
    status: {
    type: DataTypes.ENUM({
        values: [
        TASK_STATUS.PENDING,
        TASK_STATUS.IN_PROGRESS,
        TASK_STATUS.COMPLETED
        ],
    }),
    allowNull: false,
    defaultValue: TASK_STATUS.PENDING
    }

}, {
  tableName: 'tasks',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  hooks: {
    beforeValidate: (task) => {
      if (task.title) {
        task.title = task.title.trim();
      }
      if (task.description) {
        task.description = task.description.trim();
      }
    }
  }
});

// Add instance methods
Task.prototype.toJSON = function() {
  const values = Object.assign({}, this.get());
  return values;
};

// Add class methods
Task.findByStatus = function(status) {
  return this.findAll({ where: { status } });
};

module.exports = Task;