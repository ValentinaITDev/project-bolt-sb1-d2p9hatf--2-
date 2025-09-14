import React from 'react';
import { 
  Users, 
  BarChart3, 
  FileText, 
  TrendingUp,
  BookOpen,
  Award,
  Download,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../stores/authStore';

const CoordinatorDashboard: React.FC = () => {
  const { user } = useAuthStore();

  const institutionStats = {
    totalStudents: 485,
    totalTeachers: 28,
    averageGrade: 3.9,
    improvement: '+0.4',
    activeAssignments: 15,
    completionRate: 87
  };

  const gradeDistribution = [
    { grade: '1°', students: 85, average: 4.1, improvement: '+0.3' },
    { grade: '2°', students: 92, average: 3.8, improvement: '+0.5' },
    { grade: '3°', students: 88, average: 3.9, improvement: '+0.2' },
    { grade: '4°', students: 94, average: 4.0, improvement: '+0.6' },
    { grade: '5°', students: 86, average: 3.7, improvement: '+0.4' },
  ];

  const subjectPerformance = [
    { subject: 'Matemáticas', average: 3.8, students: 485, improvement: '+0.5' },
    { subject: 'Español', average: 4.1, students: 485, improvement: '+0.3' },
    { subject: 'Ciencias', average: 3.9, students: 485, improvement: '+0.7' },
    { subject: 'Sociales', average: 4.0, students: 485, improvement: '+0.2' },
  ];

  const teacherStats = [
    { name: 'Prof. Ana García', assignments: 12, students: 28, avgGrade: 4.2 },
    { name: 'Prof. Carlos Ruiz', assignments: 10, students: 25, avgGrade: 3.8 },
    { name: 'Prof. María López', assignments: 15, students: 30, avgGrade: 4.0 },
    { name: 'Prof. Pedro Martín', assignments: 8, students: 22, avgGrade: 3.9 },
  ];

  const getImprovementColor = (improvement: string) => {
    const value = parseFloat(improvement.replace('+', ''));
    if (value >= 0.5) return 'text-green-600';
    if (value >= 0.2) return 'text-yellow-600';
    return 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard Coordinación 📊
          </h1>
          <p className="text-gray-600 mt-1">
            Supervisa el rendimiento académico y gestiona reportes institucionales
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filtros</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Exportar Reporte</span>
          </Button>
        </div>
      </div>

      {/* Institution Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{institutionStats.totalStudents}</p>
              <p className="text-sm text-gray-600">Estudiantes</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{institutionStats.totalTeachers}</p>
              <p className="text-sm text-gray-600">Profesores</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{institutionStats.averageGrade}</p>
              <p className="text-sm text-gray-600">Promedio General</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <TrendingUp className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-600">{institutionStats.improvement}</p>
              <p className="text-sm text-gray-600">Mejora</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <FileText className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{institutionStats.activeAssignments}</p>
              <p className="text-sm text-gray-600">Tareas Activas</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{institutionStats.completionRate}%</p>
              <p className="text-sm text-gray-600">Completado</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grade Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>Estudiantes por Grado</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {gradeDistribution.map((grade, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-blue-600">{grade.grade}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{grade.students} estudiantes</p>
                    <p className="text-sm text-gray-600">Promedio: {grade.average}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${getImprovementColor(grade.improvement)}`}>
                    {grade.improvement}
                  </p>
                  <p className="text-xs text-gray-500">Mejora</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Subject Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-green-600" />
              <span>Rendimiento por Materia</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {subjectPerformance.map((subject, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{subject.subject}</p>
                    <p className="text-sm text-gray-600">{subject.students} estudiantes</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="mb-1">
                      {subject.average}
                    </Badge>
                    <p className={`text-sm font-medium ${getImprovementColor(subject.improvement)}`}>
                      {subject.improvement}
                    </p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(subject.average / 5) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Teacher Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-purple-600" />
            <span>Desempeño de Profesores</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Profesor</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Tareas Creadas</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Estudiantes</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Promedio</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {teacherStats.map((teacher, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="font-medium text-gray-900">{teacher.name}</div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline">{teacher.assignments}</Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{teacher.students}</td>
                    <td className="py-3 px-4">
                      <Badge variant="secondary">{teacher.avgGrade}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Button size="sm" variant="outline">
                        Ver Detalles
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button className="w-full mt-4" variant="outline">
            Ver Todos los Profesores
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default CoordinatorDashboard;