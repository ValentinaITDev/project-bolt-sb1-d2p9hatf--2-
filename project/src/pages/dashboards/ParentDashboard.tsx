import React from 'react';
import { 
  User, 
  BarChart3, 
  Calendar, 
  BookOpen, 
  TrendingUp,
  Award,
  MessageCircle,
  Bell
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../stores/authStore';

const ParentDashboard: React.FC = () => {
  const { user } = useAuthStore();

  const children = [
    {
      id: 1,
      name: 'Ana García',
      grade: '3°A',
      currentAverage: 4.2,
      previousAverage: 3.4,
      improvement: '+0.8',
      subjects: [
        { name: 'Matemáticas', grade: 4.5, improvement: '+1.2' },
        { name: 'Español', grade: 4.1, improvement: '+0.5' },
        { name: 'Ciencias', grade: 4.0, improvement: '+0.8' },
        { name: 'Sociales', grade: 4.2, improvement: '+0.7' }
      ]
    },
    {
      id: 2,
      name: 'Carlos García',
      grade: '1°B',
      currentAverage: 3.8,
      previousAverage: 3.2,
      improvement: '+0.6',
      subjects: [
        { name: 'Matemáticas', grade: 3.9, improvement: '+0.7' },
        { name: 'Español', grade: 3.8, improvement: '+0.4' },
        { name: 'Ciencias', grade: 3.7, improvement: '+0.6' },
        { name: 'Sociales', grade: 3.8, improvement: '+0.8' }
      ]
    }
  ];

  const upcomingEvents = [
    {
      date: '2025-01-15',
      title: 'Entrega de Matemáticas',
      child: 'Ana García',
      type: 'assignment',
      priority: 'high'
    },
    {
      date: '2025-01-17',
      title: 'Examen de Español',
      child: 'Carlos García',
      type: 'exam',
      priority: 'high'
    },
    {
      date: '2025-01-20',
      title: 'Reunión de Padres',
      child: 'Ambos',
      type: 'meeting',
      priority: 'medium'
    },
    {
      date: '2025-01-22',
      title: 'Entrega Proyecto Ciencias',
      child: 'Ana García',
      type: 'assignment',
      priority: 'medium'
    }
  ];

  const recentCommunications = [
    {
      from: 'Prof. Ana Martínez',
      subject: 'Excelente progreso en Matemáticas',
      message: 'Ana ha mostrado una mejora notable en operaciones básicas...',
      date: '2025-01-10',
      child: 'Ana García'
    },
    {
      from: 'Prof. Carlos Ruiz',
      subject: 'Participación en clase',
      message: 'Carlos ha sido muy participativo en las últimas clases...',
      date: '2025-01-08',
      child: 'Carlos García'
    }
  ];

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'assignment':
        return <BookOpen className="w-4 h-4 text-blue-600" />;
      case 'exam':
        return <BarChart3 className="w-4 h-4 text-red-600" />;
      case 'meeting':
        return <MessageCircle className="w-4 h-4 text-purple-600" />;
      default:
        return <Calendar className="w-4 h-4 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard de Padre 👨‍👩‍👧‍👦
          </h1>
          <p className="text-gray-600 mt-1">
            Sigue el progreso académico de tus hijos
          </p>
        </div>
        <Button className="flex items-center space-x-2">
          <MessageCircle className="w-4 h-4" />
          <span>Contactar Profesor</span>
        </Button>
      </div>

      {/* Children Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {children.map(child => (
          <Card key={child.id} className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-500 to-transparent opacity-10"></div>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">{child.name}</CardTitle>
                  <p className="text-sm text-gray-600">{child.grade}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{child.currentAverage}</p>
                  <p className="text-xs text-gray-600">Promedio Actual</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-500">{child.previousAverage}</p>
                  <p className="text-xs text-gray-600">Anterior</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{child.improvement}</p>
                  <p className="text-xs text-gray-600">Mejora</p>
                </div>
              </div>
              
              <div className="space-y-2">
                {child.subjects.map((subject, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{subject.name}</span>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">{subject.grade}</Badge>
                      <span className="text-green-600 font-medium text-xs">
                        {subject.improvement}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button className="w-full" variant="outline">
                Ver Progreso Detallado
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              <span>Próximos Eventos</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex flex-col items-center">
                    {getEventIcon(event.type)}
                    <span className="text-xs text-gray-500 mt-1">
                      {formatDate(event.date)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{event.title}</p>
                    <p className="text-sm text-gray-600">{event.child}</p>
                  </div>
                </div>
                <Badge variant={getPriorityColor(event.priority)} className="text-xs">
                  {event.priority}
                </Badge>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              Ver Calendario Completo
            </Button>
          </CardContent>
        </Card>

        {/* Recent Communications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5 text-blue-600" />
              <span>Comunicaciones Recientes</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentCommunications.map((comm, index) => (
              <div key={index} className="p-3 border border-gray-200 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{comm.subject}</p>
                    <p className="text-xs text-gray-600">De: {comm.from}</p>
                  </div>
                  <span className="text-xs text-gray-500">{formatDate(comm.date)}</span>
                </div>
                <p className="text-sm text-gray-700 mb-2">{comm.message}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {comm.child}
                  </Badge>
                  <Button size="sm" variant="outline">
                    Responder
                  </Button>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              Ver Todas las Comunicaciones
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Progress Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span>Resumen de Progreso</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">2</p>
              <p className="text-sm text-gray-600">Hijos en Refuerzo</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-600">+0.7</p>
              <p className="text-sm text-gray-600">Mejora Promedio</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <BookOpen className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">8</p>
              <p className="text-sm text-gray-600">Materias Totales</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Bell className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">3</p>
              <p className="text-sm text-gray-600">Eventos Próximos</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ParentDashboard;