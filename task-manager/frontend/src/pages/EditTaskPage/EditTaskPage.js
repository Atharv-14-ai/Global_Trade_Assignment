import React, { useEffect, useState } from 'react';
import { Container, Button, Alert } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../../components/Header/Header';
import TaskForm from '../../components/TaskForm/TaskForm';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { useTasks } from '../../context/TaskContext';
import { FaArrowLeft } from 'react-icons/fa';
import styles from './EditTaskPage.module.css';

const EditTaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateTask, getTaskById, loading, error, clearError } = useTasks();
  
  const [task, setTask] = useState(null);
  const [formLoading, setFormLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        setFormLoading(true);
        const response = await getTaskById(id);
        setTask(response.data?.task || null);
      } catch (err) {
        setFetchError(err.message || 'Failed to load task');
      } finally {
        setFormLoading(false);
      }
    };

    if (id) {
      fetchTask();
    }
  }, [id, getTaskById]);

  const handleSubmit = async (formData) => {
    try {
      await updateTask(id, formData);
      navigate('/', { 
        state: { message: 'Task updated successfully!' } 
      });
    } catch (err) {
      // Error is already set in context
    }
  };

  if (formLoading) {
    return (
      <div className={`d-flex flex-column min-vh-100 ${styles.pageContainer}`}>
        <Header />
        <main className={`flex-grow-1 d-flex align-items-center justify-content-center ${styles.loadingContainer}`}>
          <LoadingSpinner text="Loading task details..." />
        </main>
      </div>
    );
  }

  if (fetchError || !task) {
    return (
      <div className={`d-flex flex-column min-vh-100 ${styles.pageContainer}`}>
        <Header />
        <main className="flex-grow-1 py-4">
          <Container className={styles.formContainer}>
            <Button
              variant="link"
              onClick={() => navigate('/')}
              className={`mb-4 px-0 d-flex align-items-center text-decoration-none ${styles.backButton}`}
            >
              <FaArrowLeft className="me-2" />
              Back to Dashboard
            </Button>
            
            <div className={styles.errorContainer}>
              <Alert variant="danger" className="text-center py-5">
                <Alert.Heading>Task Not Found</Alert.Heading>
                <p className="mb-3">
                  {fetchError || 'The task you are looking for does not exist.'}
                </p>
                <Button variant="outline-danger" onClick={() => navigate('/')}>
                  Go to Dashboard
                </Button>
              </Alert>
            </div>
          </Container>
        </main>
      </div>
    );
  }

  return (
    <div className={`d-flex flex-column min-vh-100 ${styles.pageContainer}`}>
      <Header />
      
      <main className="flex-grow-1 py-4">
        <Container className={styles.formContainer}>
          {/* Back Button */}
          <Button
            variant="link"
            onClick={() => navigate('/')}
            className={`mb-3 px-0 d-flex align-items-center text-decoration-none ${styles.backButton}`}
          >
            <FaArrowLeft className="me-2" />
            Back to Dashboard
          </Button>

          {/* Page Header */}
          <div className={styles.pageHeader}>
            <h1 className={styles.pageTitle}>Edit Task</h1>
            <p className={styles.pageSubtitle}>
              Update the task details below
            </p>
            <div className={styles.taskMeta}>
              <small className={styles.taskId}>
                Task ID: <code>{id}</code>
              </small>
              <span className="text-muted">•</span>
              <small className={styles.taskDate}>
                Created: {new Date(task.created_at).toLocaleDateString()}
              </small>
            </div>
          </div>

          {/* Task Form */}
          <TaskForm
            initialData={task}
            onSubmit={handleSubmit}
            loading={loading}
            error={error}
          />

          {/* Danger Zone */}
          <div className={styles.dangerZone}>
            <h5 className={styles.dangerZoneTitle}>Danger Zone</h5>
            <div className={styles.dangerCard}>
              <div className={styles.dangerContent}>
                <div className={styles.dangerText}>
                  <h6>Delete this task</h6>
                  <p>
                    Once you delete a task, there is no going back. Please be certain.
                  </p>
                </div>
                <Button
                  variant="outline-danger"
                  onClick={() => navigate('/')}
                  className={styles.deleteButton}
                >
                  Delete Task
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
};

export default EditTaskPage;