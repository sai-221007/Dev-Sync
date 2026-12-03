import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DevSyncProvider } from './context/DevSyncContext';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import WorkspacePage from './pages/WorkspacePage';
import ProjectsPage from './pages/ProjectsPage';
import TasksPage from './pages/TasksPage';
import TeamPage from './pages/TeamPage';
import ReviewsPage from './pages/ReviewsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import NotificationsPage from './pages/NotificationsPage';
import AuthPage from './pages/AuthPage';

export const App: React.FC = () => {
  return (
    <DevSyncProvider>
      <BrowserRouter>
        <Routes>
          {/* Default Opening Route: Starts directly with the Registration Page */}
          <Route path="/" element={<AuthPage initialMode="register" />} />
          <Route path="/register" element={<AuthPage initialMode="register" />} />
          <Route path="/login" element={<AuthPage initialMode="login" />} />
          <Route path="/auth/login" element={<AuthPage initialMode="login" />} />
          <Route path="/auth/signup" element={<AuthPage initialMode="register" />} />

          {/* Platform Home Page with Interactive Zoomable 3D Workstation Showcase */}
          <Route path="/home" element={<LandingPage />} />

          {/* Authenticated Workspace App Layout */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/workspace/:projectId" element={<WorkspacePage />} />
            <Route path="/workspace" element={<WorkspacePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </DevSyncProvider>
  );
};
export default App;
