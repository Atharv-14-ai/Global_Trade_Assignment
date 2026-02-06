import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import { TASK_STATUS, TASK_STATUS_LABELS } from '../../utils/constants';
import { validateTaskForm } from '../../utils/helpers';
import styles from './TaskForm.module.css';

const TaskForm = ({ 
  onSubmit, 
  initialData = null, 
  loading = false,
  error = null 
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: TASK_STATUS.PENDING
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        status: initialData.status || TASK_STATUS.PENDING
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Validate on change
    if (touched[name]) {
      const validationErrors = validateTaskForm({ ...formData, [name]: value });
      setErrors(prev => ({ ...prev, [name]: validationErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const validationErrors = validateTaskForm(formData);
    setErrors(prev => ({ ...prev, [name]: validationErrors[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);
    
    // Validate all fields
    const validationErrors = validateTaskForm(formData);
    setErrors(validationErrors);
    
    // Check if there are any errors
    if (Object.keys(validationErrors).length === 0) {
      onSubmit(formData);
    }
  };

  const isSubmitDisabled = loading || Object.keys(errors).some(key => errors[key]);

  return (
    <Card className={`shadow ${styles.formCard}`}>
      <Card.Body>
        <Card.Title className={`mb-4 ${styles.formTitle}`}>
          {initialData ? 'Edit Task' : 'Create New Task'}
        </Card.Title>

        {error && (
          <Alert variant="danger" className="mb-4">
            {error}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          {/* Title Field */}
          <Form.Group className={`mb-3 ${styles.formGroup}`}>
            <Form.Label className={styles.requiredField}>
              Title
            </Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              onBlur={handleBlur}
              isInvalid={touched.title && errors.title}
              placeholder="Enter task title"
              disabled={loading}
              className={styles.formControl}
            />
            <Form.Control.Feedback type="invalid" className={styles.errorText}>
              {errors.title}
            </Form.Control.Feedback>
            <Form.Text className="text-muted">
              Minimum 3 characters, maximum 255 characters
            </Form.Text>
          </Form.Group>

          {/* Description Field */}
          <Form.Group className={`mb-3 ${styles.formGroup}`}>
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              onBlur={handleBlur}
              isInvalid={touched.description && errors.description}
              placeholder="Enter task description (optional)"
              disabled={loading}
              className={styles.formControl}
            />
            <Form.Control.Feedback type="invalid" className={styles.errorText}>
              {errors.description}
            </Form.Control.Feedback>
            <Form.Text className="text-muted">
              Maximum 1000 characters
            </Form.Text>
          </Form.Group>

          {/* Status Field */}
          <Form.Group className={`mb-4 ${styles.formGroup}`}>
            <Form.Label>Status</Form.Label>
            <Form.Select
              name="status"
              value={formData.status}
              onChange={handleChange}
              disabled={loading}
              className={styles.formControl}
            >
              {Object.entries(TASK_STATUS_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Action Buttons */}
          <div className="d-flex gap-2">
            <Button
              variant="primary"
              type="submit"
              disabled={isSubmitDisabled}
              className={`flex-grow-1 ${styles.submitButton}`}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" />
                  {initialData ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                initialData ? 'Update Task' : 'Create Task'
              )}
            </Button>
            
            {initialData && (
              <Button
                variant="outline-secondary"
                type="button"
                onClick={() => window.history.back()}
                disabled={loading}
              >
                Cancel
              </Button>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default TaskForm;