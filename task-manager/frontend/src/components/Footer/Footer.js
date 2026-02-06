import React from 'react';
import { Container } from 'react-bootstrap';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`bg-light py-4 mt-auto border-top ${styles.footer}`}>
      <Container className={styles.footerContent}>
        <div className="text-center text-muted">
          <p className="mb-1">
            <strong className={styles.companyName}>Task Management System</strong> - Full Stack Internship Assessment
          </p>
          <p className="mb-0">
            © {currentYear} GLOBAL TREND. All rights reserved.
          </p>
          <small className="text-muted">
            Built with React, Express, and PostgreSQL
          </small>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;