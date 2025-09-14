import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LogOut, 
  User, 
  Settings, 
  BookOpen, 
  Users, 
  BarChart3, 
  Calendar,
  FileText,
  Home
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { Button } from './ui/Button';
import { getInitials } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNavItems = () => {
    if (!user) return [];

    const baseItems = [
      { path: '/dashboard', label: 'Dashboard', icon: Home },
    ];

    switch (user.role) {
      case 'student':
        return [
          ...baseItems,
          { path: '/subjects', label: 'Materias', icon: BookOpen },
          { path: '/assignments', label: 'Tareas', icon: FileText },
          { path: '/grades', label: 'Notas', icon: BarChart3 },
          { path: '/calendar', label: 'Calendario', icon: Calendar },
        ];
      
      case 'teacher':
        return [
          ...baseItems,
          { path: '/subjects', label: 'Materias', icon: BookOpen },
          { path: '/assignments', label: 'Tareas', icon: FileText },
          { path: '/students', label: 'Estudiantes', icon: Users },
          { path: '/grades', label: 'Calificaciones', icon: BarChart3 },
        ];
      
      case 'coordinator':
        return [
          ...baseItems,
          { path: '/reports', label: 'Reportes', icon: BarChart3 },
          { path: '/teachers', label: 'Profesores', icon: Users },
          { path: '/students', label: 'Estudiantes', icon: Users },
        ];
      
      case 'parent':
        return [
          ...baseItems,
          { path: '/children', label: 'Mis Hijos', icon: Users },
          { path: '/progress', label: 'Progreso', icon: BarChart3 },
        ];
      
      case 'secretary':
        return [
          ...baseItems,
          { path: '/institutions', label: 'Instituciones', icon: BookOpen },
          { path: '/global-reports', label: 'Reportes Globales', icon: BarChart3 },
        ];
      
      case 'admin':
        return [
          ...baseItems,
          { path: '/users', label: 'Usuarios', icon: Users },
          { path: '/institutions', label: 'Instituciones', icon: BookOpen },
          { path: '/settings', label: 'Configuración', icon: Settings },
        ];
      
      default:
        return baseItems;
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Altius Academy</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-6">
              {navItems.map(item => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* User Menu */}
            {user && (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-white">
                      {getInitials(`${user.firstName} ${user.lastName}`)}
                    </span>
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-sm font-medium text-gray-900">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">
                      {user.role}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center space-x-1"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Cerrar Sesión</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-white border-b border-gray-200">
        <div className="px-4 py-2">
          <nav className="flex space-x-4 overflow-x-auto">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-md text-xs font-medium transition-colors min-w-max ${
                    isActive
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;