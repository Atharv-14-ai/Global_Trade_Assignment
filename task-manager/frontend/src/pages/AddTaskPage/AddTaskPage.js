import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import TaskForm from '../../components/TaskForm/TaskForm';
import { useTasks } from '../../context/TaskContext';
import { FaArrowLeft } from 'react-icons/fa';
import styles from './AddTaskPage.module.css';

const AddTaskPage = () => {
  const navigate = useNavigate();
  const { addTask, loading, error, clearError } = useTasks();

  const handleSubmit = async (formData) => {
    try {
      await addTask(formData);
      navigate('/', { 
        state: { message: 'Task created successfully!' } 
      });
    } catch (err) {
      // Error is already set in context
    }
  };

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
            <h1 className={styles.pageTitle}>Create New Task</h1>
            <p className={styles.pageSubtitle}>
              Fill in the details below to create a new task
            </p>
          </div>

          {/* Task Form */}
          <TaskForm
            onSubmit={handleSubmit}
            loading={loading}
            error={error}
          />

          {/* Tips Section */}
          <div className={styles.tipsSection}>
            <h5 className={styles.tipsTitle}>Tips for effective task management:</h5>
            <div className="row">
              <div className="col-md-4 mb-3">
                <div className={styles.tipCard}>
                  <h6>Be Specific</h6>
                  <small>
                    Use clear and descriptive titles that explain exactly what needs to be done.
                  </small>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className={styles.tipCard}>
                  <h6>Set Priorities</h6>
                  <small>
                    Use the status field to track progress and prioritize your work effectively.
                  </small>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className={styles.tipCard}>
                  <h6>Add Details</h6>
                  <small>
                    Include relevant information in the description to avoid confusion later.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
};

export default AddTaskPage;