import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import HomePage from './pages/HomePage/HomePage';
import AddTaskPage from './pages/AddTaskPage/AddTaskPage';
import EditTaskPage from './pages/EditTaskPage/EditTaskPage';
import Footer from './components/Footer/Footer';
import './styles/App.css';

function App() {
  return (
    <TaskProvider>
      <div className="App d-flex flex-column min-vh-100">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add" element={<AddTaskPage />} />
          <Route path="/edit/:id" element={<EditTaskPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </TaskProvider>
  );
}

export default App;