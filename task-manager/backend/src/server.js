const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { sequelize, testConnection } = require('./config/database');
const taskRoutes = require('./routes/taskRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

// Import models
const Task = require('./models/Task');

// Initialize express app
const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Basic route for testing
app.get('/', (req, res) => {
  res.json({
    message: 'Task Management API',
    version: '1.0.0',
    status: 'active',
    timestamp: new Date().toISOString(),
    documentation: 'Visit /api-docs for API documentation',
    endpoints: {
      tasks: '/api/tasks',
      health: '/health',
      stats: '/api/tasks/stats'
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  const healthStatus = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'task-manager-api',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    database: sequelize.authenticate ? 'connected' : 'disconnected'
  };
  
  res.json(healthStatus);
});

// API Routes
app.use('/api/tasks', taskRoutes);

// API Documentation
app.get('/api-docs', (req, res) => {
  res.json({
    api_documentation: {
      base_url: '/api/tasks',
      endpoints: [
        {
          method: 'GET',
          path: '/',
          description: 'Get all tasks',
          query_params: 'status (optional)',
          example: 'GET /api/tasks?status=pending'
        },
        {
          method: 'GET',
          path: '/stats',
          description: 'Get task statistics',
          example: 'GET /api/tasks/stats'
        },
        {
          method: 'GET',
          path: '/:id',
          description: 'Get single task by ID',
          example: 'GET /api/tasks/1'
        },
        {
          method: 'POST',
          path: '/',
          description: 'Create new task',
          body: {
            title: 'string (required)',
            description: 'string (optional)',
            status: 'string (optional, default: pending)'
          },
          example: 'POST /api/tasks with JSON body'
        },
        {
          method: 'PUT',
          path: '/:id',
          description: 'Update task',
          example: 'PUT /api/tasks/1 with JSON body'
        },
        {
          method: 'DELETE',
          path: '/:id',
          description: 'Delete task',
          example: 'DELETE /api/tasks/1'
        }
      ]
    }
  });
});

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

// Server configuration
const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {
  try {
    // Test database connection
    console.log('🔗 Connecting to database...');
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.warn('⚠️  Starting server without database connection...');
    }

    // Start server
    app.listen(PORT, () => {
      console.log(`
      🚀 Server Started Successfully!
      ==================================
      📍 Port: ${PORT}
      📁 Environment: ${process.env.NODE_ENV || 'development'}
      🔗 Local URL: http://localhost:${PORT}
      🗄️  Database: ${dbConnected ? 'Connected ✅' : 'Disconnected ⚠️'}
      📊 API Docs: http://localhost:${PORT}/api-docs
      🏥 Health Check: http://localhost:${PORT}/health
      ==================================
      `);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM RECEIVED. Shutting down gracefully...');
  server.close(() => {
    console.log('💥 Process terminated!');
  });
});

// Start the application
startServer();

module.exports = app;