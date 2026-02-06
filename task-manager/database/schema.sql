-- ===============================
-- Task Manager Database Schema
-- ===============================

CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster status filtering
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);

-- Auto-update updated_at on row update
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_tasks_updated_at
BEFORE UPDATE ON tasks
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- ===============================
-- Optional: Seed Data (Dev Only)
-- ===============================
INSERT INTO tasks (title, description, status) VALUES
('Complete project proposal', 'Write and submit the project proposal document', 'pending'),
('Review code changes', 'Review pull request #123 from the development team', 'in-progress'),
('Update documentation', 'Update API documentation with new endpoints', 'completed'),
('Team meeting', 'Weekly team sync meeting at 10 AM', 'pending'),
('Fix login bug', 'Investigate and fix the login issue on mobile devices', 'in-progress');
