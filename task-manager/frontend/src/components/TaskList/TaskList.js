import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Badge, Alert } from 'react-bootstrap';
import TaskItem from '../TaskItem/TaskItem';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../ErrorAlert/ErrorAlert';
import { TASK_STATUS, TASK_STATUS_LABELS } from '../../utils/constants';
import styles from './TaskList.module.css';

const TaskList = ({ 
  tasks, 
  loading, 
  error, 
  onDelete, 
  onStatusChange,
  onFilterChange,
  stats 
}) => {
  const [filter, setFilter] = useState('');
  const [filteredTasks, setFilteredTasks] = useState(tasks);

  useEffect(() => {
    if (filter) {
      setFilteredTasks(tasks.filter(task => task.status === filter));
    } else {
      setFilteredTasks(tasks);
    }
  }, [filter, tasks]);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    if (onFilterChange) {
      onFilterChange(newFilter);
    }
  };

  const clearFilter = () => {
    setFilter('');
    if (onFilterChange) {
      onFilterChange('');
    }
  };

  if (loading && tasks.length === 0) {
    return <LoadingSpinner text="Loading tasks..." />;
  }

  return (
    <Container fluid="md" className={`py-4 ${styles.container}`}>
      {/* Stats Section */}
      {stats && (
        <div className={`mb-4 p-3 rounded shadow-sm ${styles.statsContainer}`}>
          <h5 className={styles.statsTitle}>Task Statistics</h5>
          <Row>
            <Col md={3} sm={6} className="mb-2">
              <div className={styles.statCard}>
                <div className={styles.statValue}>{stats.total || 0}</div>
                <div className={styles.statLabel}>Total Tasks</div>
              </div>
            </Col>
            <Col md={3} sm={6} className="mb-2">
              <div className={styles.statCard}>
                <div className={styles.statValue}>{stats.pending || 0}</div>
                <div className={styles.statLabel}>Pending</div>
              </div>
            </Col>
            <Col md={3} sm={6} className="mb-2">
              <div className={styles.statCard}>
                <div className={styles.statValue}>{stats.inProgress || 0}</div>
                <div className={styles.statLabel}>In Progress</div>
              </div>
            </Col>
            <Col md={3} sm={6} className="mb-2">
              <div className={styles.statCard}>
                <div className={styles.statValue}>{stats.completed || 0}</div>
                <div className={styles.statLabel}>Completed</div>
              </div>
            </Col>
          </Row>
        </div>
      )}

      {/* Filter Controls */}
      <div className={`d-flex justify-content-between align-items-center mb-4 ${styles.headerRow}`}>
        <div>
          <h4 className="mb-0">
            Tasks {filter && `(${TASK_STATUS_LABELS[filter]})`}
          </h4>
          <small className="text-muted">
            {filteredTasks.length} of {tasks.length} tasks shown
          </small>
        </div>
        
        <div className={styles.filterControls}>
          <Form.Select
            style={{ width: 'auto' }}
            value={filter}
            onChange={(e) => handleFilterChange(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="">All Tasks</option>
            {Object.entries(TASK_STATUS_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </Form.Select>
          
          {filter && (
            <Button variant="outline-secondary" onClick={clearFilter}>
              Clear Filter
            </Button>
          )}
        </div>
      </div>

      {/* Error Display */}
      <ErrorAlert error={error} onClose={() => {}} />

      {/* Empty State */}
      {!loading && filteredTasks.length === 0 && (
        <div className={styles.emptyState}>
          <div className={styles.emptyStateIcon}>📝</div>
          <h5 className={styles.emptyStateTitle}>No tasks found</h5>
          <p className={styles.emptyStateMessage}>
            {filter 
              ? `No tasks with status "${TASK_STATUS_LABELS[filter]}" found.`
              : 'Get started by creating your first task!'}
          </p>
          {filter && (
            <Button variant="outline-info" onClick={clearFilter}>
              View all tasks
            </Button>
          )}
        </div>
      )}

      {/* Task Grid */}
      <div className={styles.tasksGrid}>
        {filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>

      {/* Loading overlay for existing tasks */}
      {loading && tasks.length > 0 && (
        <div className={styles.loadingOverlay}>
          <LoadingSpinner size="sm" text="Updating..." />
        </div>
      )}
    </Container>
  );
};

export default TaskList;