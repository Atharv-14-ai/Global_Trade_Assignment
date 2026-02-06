import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { 
  FaEdit, 
  FaTrash, 
  FaClock, 
  FaPlay, 
  FaCheck,
  FaCalendarAlt 
} from 'react-icons/fa';
import { 
  TASK_STATUS_LABELS, 
  TASK_STATUS_COLORS 
} from '../../utils/constants';
import { formatDate, truncateText } from '../../utils/helpers';
import styles from './TaskItem.module.css';

const TaskItem = ({ task, onDelete, onStatusChange }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <FaClock />;
      case 'in-progress': return <FaPlay />;
      case 'completed': return <FaCheck />;
      default: return null;
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      onDelete(task.id);
    }
  };

  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case 'pending': return 'in-progress';
      case 'in-progress': return 'completed';
      case 'completed': return 'pending';
      default: return 'pending';
    }
  };

  const getStatusBadgeClass = (status) => {
    return `${styles.statusBadge} ${styles[status.replace('-', '')]}`;
  };

  return (
    <Card className={`h-100 shadow-sm hover-shadow ${styles.taskCard}`}>
      <Card.Body>
        <div className={styles.taskHeader}>
          <div>
            <Badge 
              className={`d-flex align-items-center gap-1 mb-2 ${getStatusBadgeClass(task.status)}`}
            >
              {getStatusIcon(task.status)}
              {TASK_STATUS_LABELS[task.status]}
            </Badge>
            <Card.Title className={`mb-2 ${styles.taskTitle}`}>
              {task.title}
            </Card.Title>
          </div>
          <div className={styles.actionButtons}>
            <Button
              variant="outline-primary"
              size="sm"
              as={Link}
              to={`/edit/${task.id}`}
              title="Edit task"
              className={styles.actionButton}
            >
              <FaEdit />
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={handleDelete}
              title="Delete task"
              className={styles.actionButton}
            >
              <FaTrash />
            </Button>
          </div>
        </div>

        <Card.Text className={`text-muted mb-3 ${styles.taskDescription}`}>
          {truncateText(task.description || 'No description provided', 150)}
        </Card.Text>

        <div className={styles.taskFooter}>
          <small className={styles.taskDate}>
            <FaCalendarAlt className="me-1" />
            {formatDate(task.created_at)}
          </small>
          
          <Button
            variant="outline-secondary"
            size="sm"
            onClick={() => onStatusChange(task.id, getNextStatus(task.status))}
            title="Change status"
          >
            Update Status
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default TaskItem;