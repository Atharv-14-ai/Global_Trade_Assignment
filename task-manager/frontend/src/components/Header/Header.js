import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTasks, faPlus, faHome } from '@fortawesome/free-solid-svg-icons';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';

const Header = ({ taskCount = 0 }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className={`shadow ${styles.header}`}>
      <Container>
        <Navbar.Brand as={Link} to="/" className={`d-flex align-items-center ${styles.brand}`}>
          <FontAwesomeIcon icon={faTasks} className="me-2" />
          <span className="fw-bold">Task Manager</span>

          {taskCount > 0 && (
            <Badge bg="primary" className="ms-2">
              {taskCount} tasks
            </Badge>
          )}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link
              as={Link}
              to="/"
              className={`${styles.navLink} ${isActive('/') ? styles.activeLink : ''}`}
            >
              <FontAwesomeIcon icon={faHome} className="me-1" />
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/add"
              className={`${styles.navLink} ${isActive('/add') ? styles.activeLink : ''}`}
            >
              <FontAwesomeIcon icon={faPlus} className="me-1" />
              Add Task
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
