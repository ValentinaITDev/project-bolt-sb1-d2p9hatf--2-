import React from 'react';
import { 
  Users, 
  FileText, 
  BookOpen, 
  BarChart3, 
  Plus, 
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../stores/authStore';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuthStore();

  const subjects = [
    { id: 1, name: 'Matemáticas 3°A', students: 28, assignments: 12, avgGrade: 3.8 },
    { id: 2, name: 'Matemáticas 3°B', students: 25, assignments: 12, avgGrade: 4.1 },
    { id: 3, name: 'Matemáticas 4°A', students: 30, assignments: 10, avgGrade: 3.6 },
  ];

  const recentAssignments = [
    {
      id: 1,
      title: 'Operaciones Básicas',
      subject: 'Matemáticas 3°A',
      submitted: 18,
      total: 28,
      pending: 10,
      dueDate: '2025-01-15',
      status: 'active'
    },
    {
      id: 2,
      title: 'Fracciones Simples',
      subject: 'Matemáticas 3°B',
      submitted: 22,
      total: 25,
      pending: 3,
      dueDate: '2025-01-18',
      status: 'active'
    },
    {
      id: 3,
      title: 'Multiplicación',
      subject: 'Matemáticas 4°A',
      submitted: 30,
      total: 30,
      pending: 0,
      dueDate: '2025-01-12',
      status: 'completed'
    },
  ];

  const studentProgress = [
    { name: 'Ana García', improvement: '+1.2', currentGrade: 4.3, subject: 'Matemáticas 3°A' },
    { name: 'Carlos Ruiz', improvement: '+0.8', currentGrade: 3.9, subject: 'Matemáticas 3°B' },
    { name: 'María López', improvement: '+1.5', currentGrade: 4.5, subject: 'Matemáticas 4°A' },
    { name: 'Pedro Martín', improvement: '+0.6', currentGrade: 3.7, subject: 'Matemáticas 3°A' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'active':
        return <Clock className="w-4 h-4 text-orange-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-red-600" />;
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
            Bienvenido, Prof. {user?.firstName} 👨‍🏫
          </h1>
          <p className="text-gray-600 mt-1">
            Gestiona tus clases y haz seguimiento al progreso de tus estudiantes
          </p>
        </div>
        <Button className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Nueva Tarea</span>
        </Button>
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
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Estudiantes</p>
                <p className="text-2xl font-bold text-gray-900">83</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <FileText className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Tareas Activas</p>
                <p className="text-2xl font-bold text-gray-900">8</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Promedio General</p>
                <p className="text-2xl font-bold text-gray-900">3.8</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Subjects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>Mis Materias</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {subjects.map(subject => (
              <div key={subject.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{subject.name}</h4>
                  <Badge variant="secondary" className="text-xs">
                    Promedio: {subject.avgGrade}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{subject.students} estudiantes</span>
                  <span>{subject.assignments} tareas</span>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              Ver Todas las Materias
            </Button>
          </CardContent>
        </Card>

        {/* Recent Assignments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-orange-600" />
              <span>Tareas Recientes</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentAssignments.map(assignment => (
              <div key={assignment.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(assignment.status)}
                    <h4 className="font-medium text-gray-900">{assignment.title}</h4>
                  </div>
                  <span className="text-xs text-gray-500">
                    Vence: {formatDate(assignment.dueDate)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{assignment.subject}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-green-600">
                      {assignment.submitted} entregados
                    </span>
                    <span className="text-orange-600">
                      {assignment.pending} pendientes
                    </span>
                  </div>
                  <Button size="sm" variant="outline">
                    Revisar
                  </Button>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              Ver Todas las Tareas
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Student Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-green-600" />
            <span>Progreso Destacado de Estudiantes</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {studentProgress.map((student, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{student.name}</p>
                  <p className="text-sm text-gray-600">{student.subject}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    <Badge variant="success" className="text-sm">
                      {student.currentGrade}
                    </Badge>
                    <span className="text-sm text-green-600 font-medium">
                      {student.improvement}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button className="w-full mt-4" variant="outline">
            Ver Progreso Completo
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default TeacherDashboard;