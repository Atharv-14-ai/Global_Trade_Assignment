import React, { useEffect, useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import TaskList from '../../components/TaskList/TaskList';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert/ErrorAlert';
import { useTasks } from '../../context/TaskContext';
import { FaPlus, FaSync } from 'react-icons/fa';
import styles from './HomePage.module.css';

const HomePage = () => {
  const navigate = useNavigate();
  const { 
    tasks, 
    stats,
    loading, 
    error, 
    fetchTasks, 
    fetchTaskStats,
    deleteTask, 
    updateTask,
    clearError 
  } = useTasks();
  
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchTasks(filter);
    fetchTaskStats();
  }, [fetchTasks, fetchTaskStats, filter]);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const handleDelete = async (taskId) => {
    try {
      await deleteTask(taskId);
    } catch (err) {
      // Error is already set in context
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTask(taskId, { status: newStatus });
    } catch (err) {
      // Error is already set in context
    }
  };

  const handleRefresh = () => {
    fetchTasks(filter);
    fetchTaskStats();
  };

  return (
    <div className={`d-flex flex-column min-vh-100 ${styles.pageContainer}`}>
      <Header taskCount={tasks.length} />
      
      <main className="flex-grow-1 py-4">
        <Container fluid="md" className={styles.mainContent}>
          {/* Page Header */}
          <div className={`d-flex justify-content-between align-items-center mb-4 ${styles.headerRow}`}>
            <div className={styles.pageHeader}>
              <h1>Task Dashboard</h1>
              <p>
                Manage all your tasks in one place
              </p>
            </div>
            
            <div className={styles.actions}>
              <Button
                variant="outline-primary"
                onClick={handleRefresh}
                disabled={loading}
                className={styles.refreshButton}
              >
                <FaSync className={`${loading ? styles.spinning : ''}`} />
              </Button>
              
              <Button
                variant="primary"
                onClick={() => navigate('/add')}
                className={styles.addButton}
              >
                <FaPlus className="me-1" />
                Add Task
              </Button>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className={styles.errorSection}>
              <ErrorAlert 
                error={error} 
                onClose={clearError}
                retry={handleRefresh}
              />
            </div>
          )}

          {/* Loading State */}
          {loading && tasks.length === 0 ? (
            <LoadingSpinner text="Loading your tasks..." />
          ) : (
            <TaskList
              tasks={tasks}
              loading={loading}
              error={error}
              stats={stats}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
              onFilterChange={handleFilterChange}
            />
          )}

          {/* Loading overlay for existing tasks */}
          {loading && tasks.length > 0 && (
            <div className={styles.loadingContainer}>
              <LoadingSpinner size="sm" text="Updating..." />
            </div>
          )}
        </Container>
      </main>
    </div>
  );
};

export default HomePage;