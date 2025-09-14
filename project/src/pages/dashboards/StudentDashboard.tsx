import React from 'react';
import { 
  BookOpen, 
  FileText, 
  BarChart3, 
  Calendar, 
  Award, 
  Clock,
  TrendingUp,
  Target
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../stores/authStore';

const StudentDashboard: React.FC = () => {
  const { user } = useAuthStore();

  const subjects = [
    { id: 1, name: 'Matemáticas', color: 'bg-blue-500', progress: 85, grade: 4.2 },
    { id: 2, name: 'Español', color: 'bg-green-500', progress: 92, grade: 4.5 },
    { id: 3, name: 'Ciencias', color: 'bg-purple-500', progress: 78, grade: 3.8 },
    { id: 4, name: 'Sociales', color: 'bg-orange-500', progress: 88, grade: 4.0 },
  ];

  const pendingAssignments = [
    {
      id: 1,
      title: 'Operaciones Básicas',
      subject: 'Matemáticas',
      dueDate: '2025-01-15',
      type: 'quiz',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Lectura Comprensiva',
      subject: 'Español',
      dueDate: '2025-01-17',
      type: 'assignment',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Sistema Solar',
      subject: 'Ciencias',
      dueDate: '2025-01-20',
      type: 'quiz',
      priority: 'low'
    },
  ];

  const recentGrades = [
    { subject: 'Matemáticas', grade: 4.5, date: '2025-01-10', improvement: '+0.8' },
    { subject: 'Español', grade: 4.2, date: '2025-01-08', improvement: '+0.5' },
    { subject: 'Ciencias', grade: 3.9, date: '2025-01-05', improvement: '+1.1' },
  ];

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
            ¡Hola, {user?.firstName}! 👋
          </h1>
          <p className="text-gray-600 mt-1">
            Sigue trabajando duro. ¡Vas muy bien!
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Award className="w-6 h-6 text-yellow-500" />
          <span className="text-sm font-medium text-gray-600">Nivel: Explorador</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Materias</p>
                <p className="text-2xl font-bold text-gray-900">4</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Tareas Pendientes</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Promedio</p>
                <p className="text-2xl font-bold text-gray-900">4.1</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Mejora</p>
                <p className="text-2xl font-bold text-green-600">+0.8</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subjects Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>Mis Materias</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {subjects.map(subject => (
              <div key={subject.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${subject.color}`}></div>
                    <span className="font-medium text-gray-900">{subject.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">{subject.progress}%</span>
                    <Badge variant="secondary" className="text-xs">
                      {subject.grade}
                    </Badge>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${subject.color}`}
                    style={{ width: `${subject.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
            <Button className="w-full mt-4" variant="outline">
              Ver Todas las Materias
            </Button>
          </CardContent>
        </Card>

        {/* Pending Assignments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-orange-600" />
              <span>Tareas Pendientes</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingAssignments.map(assignment => (
              <div key={assignment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-medium text-gray-900">{assignment.title}</h4>
                    <Badge variant={getPriorityColor(assignment.priority)} className="text-xs">
                      {assignment.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{assignment.subject}</p>
                  <p className="text-xs text-gray-500">Vence: {formatDate(assignment.dueDate)}</p>
                </div>
                <Button size="sm">
                  Resolver
                </Button>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              Ver Todas las Tareas
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Grades */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-green-600" />
              <span>Notas Recientes</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentGrades.map((grade, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{grade.subject}</p>
                  <p className="text-sm text-gray-600">{formatDate(grade.date)}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    <Badge variant="success" className="text-sm">
                      {grade.grade}
                    </Badge>
                    <span className="text-sm text-green-600 font-medium">
                      {grade.improvement}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              Ver Historial Completo
            </Button>
          </CardContent>
        </Card>

        {/* Calendar Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              <span>Próximos Eventos</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="text-center">
                <p className="text-sm font-medium text-blue-600">15</p>
                <p className="text-xs text-blue-500">ENE</p>
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Quiz de Matemáticas</p>
                <p className="text-sm text-gray-600">Operaciones Básicas</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="text-center">
                <p className="text-sm font-medium text-green-600">17</p>
                <p className="text-xs text-green-500">ENE</p>
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Entrega Español</p>
                <p className="text-sm text-gray-600">Lectura Comprensiva</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="text-center">
                <p className="text-sm font-medium text-purple-600">20</p>
                <p className="text-xs text-purple-500">ENE</p>
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Examen Ciencias</p>
                <p className="text-sm text-gray-600">Sistema Solar</p>
              </div>
            </div>

            <Button className="w-full" variant="outline">
              Ver Calendario Completo
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboard;