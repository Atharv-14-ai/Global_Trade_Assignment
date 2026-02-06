-- Create database (run this in PostgreSQL CLI first)
-- CREATE DATABASE task_manager_db;

-- Connect to the database and run:
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO tasks (title, description, status) VALUES
('Complete project proposal', 'Write and submit the project proposal document', 'pending'),
('Review code changes', 'Review pull request #123 from the development team', 'in-progress'),
('Update documentation', 'Update API documentation with new endpoints', 'completed'),
('Team meeting', 'Weekly team sync meeting at 10 AM', 'pending'),
('Fix login bug', 'Investigate and fix the login issue on mobile devices', 'in-progress');

-- View all tasks
SELECT * FROM tasks;