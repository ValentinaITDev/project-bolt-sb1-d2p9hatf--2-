import React from 'react';
import { useAuthStore } from '../stores/authStore';
import AdminDashboard from './dashboards/AdminDashboard';
import StudentDashboard from './dashboards/StudentDashboard';
import TeacherDashboard from './dashboards/TeacherDashboard';
import CoordinatorDashboard from './dashboards/CoordinatorDashboard';
import ParentDashboard from './dashboards/ParentDashboard';
import SecretaryDashboard from './dashboards/SecretaryDashboard';

const Dashboard: React.FC = () => {
  const { user } = useAuthStore();

  if (!user) {
    return <div>Loading...</div>;
  }

  switch (user.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'student':
      return <StudentDashboard />;
    case 'teacher':
      return <TeacherDashboard />;
    case 'coordinator':
      return <CoordinatorDashboard />;
    case 'parent':
      return <ParentDashboard />;
    case 'secretary':
      return <SecretaryDashboard />;
    default:
      return <StudentDashboard />;
  }
};

export default Dashboard;