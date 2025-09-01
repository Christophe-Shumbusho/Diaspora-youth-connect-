import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Authentication Components
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';

// Main Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Mentorship from './pages/Mentorship';
import KnowledgeHub from './pages/KnowledgeHub';
import CareerReadiness from './pages/CareerReadiness';
import Profile from './pages/Profile';

// Protected Route Component
function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
}

function App() {
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={currentUser ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/signup" element={currentUser ? <Navigate to="/dashboard" /> : <Signup />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/mentorship" element={
            <ProtectedRoute>
              <Mentorship />
            </ProtectedRoute>
          } />
          <Route path="/knowledge-hub" element={
            <ProtectedRoute>
              <KnowledgeHub />
            </ProtectedRoute>
          } />
          <Route path="/career-readiness" element={
            <ProtectedRoute>
              <CareerReadiness />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
