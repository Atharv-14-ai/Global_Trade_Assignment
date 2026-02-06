import React from 'react';
import styles from './LoadingSpinner.module.css';

const LoadingSpinner = ({ size = 'md', text = 'Loading...' }) => {
  const sizeClass = {
    sm: styles.small,
    md: '',
    lg: styles.large
  }[size];

  return (
    <div className={`d-flex flex-column align-items-center justify-content-center my-5 ${styles.spinnerContainer}`}>
      <div className={`spinner-border text-primary ${sizeClass} ${styles.spinner}`} role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      {text && <p className={`mt-3 text-muted ${styles.spinnerText}`}>{text}</p>}
    </div>
  );
};

export default LoadingSpinner;