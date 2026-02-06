import React from 'react';
import { Alert, Button } from 'react-bootstrap';
import styles from './ErrorAlert.module.css';

const ErrorAlert = ({ error, onClose, retry = null }) => {
  if (!error) return null;

  return (
    <Alert variant="danger" className={`shadow-sm ${styles.errorAlert}`}>
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <Alert.Heading>Error!</Alert.Heading>
          <p className="mb-0">{error}</p>
        </div>
        <div className="d-flex gap-2">
          {retry && (
            <Button variant="outline-danger" size="sm" onClick={retry}>
              Retry
            </Button>
          )}
          {onClose && (
            <Button
              variant="danger"
              size="sm"
              onClick={onClose}
              aria-label="Close"
              className={styles.closeButton}
            >
              ×
            </Button>
          )}
        </div>
      </div>
    </Alert>
  );
};

export default ErrorAlert;