import React from 'react';
import { 
  School, 
  Users, 
  BarChart3, 
  TrendingUp,
  Globe,
  Award,
  Download,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../stores/authStore';

const SecretaryDashboard: React.FC = () => {
  const { user } = useAuthStore();

  const globalStats = {
    totalInstitutions: 456,
    totalStudents: 15847,
    totalTeachers: 1203,
    averageImprovement: '+0.6',
    activePrograms: 23,
    completionRate: 89
  };

  const institutionRanking = [
    { name: 'I.E. San José', students: 485, avgGrade: 4.2, improvement: '+0.8', region: 'Norte' },
    { name: 'Colegio Santa María', students: 623, avgGrade: 4.1, improvement: '+0.7', region: 'Centro' },
    { name: 'I.E. Simón Bolívar', students: 412, avgGrade: 4.0, improvement: '+0.9', region: 'Sur' },
    { name: 'Colegio Moderno', students: 356, avgGrade: 3.9, improvement: '+0.5', region: 'Norte' },
    { name: 'I.E. José Martí', students: 392, avgGrade: 3.8, improvement: '+0.6', region: 'Centro' },
  ];

  const regionalStats = [
    { region: 'Norte', institutions: 152, students: 5234, avgGrade: 4.0, improvement: '+0.7' },
    { region: 'Centro', institutions: 189, students: 6891, avgGrade: 3.9, improvement: '+0.6' },
    { region: 'Sur', institutions: 115, students: 3722, avgGrade: 3.8, improvement: '+0.5' },
  ];

  const monthlyProgress = [
    { month: 'Septiembre', beforeAvg: 2.8, afterAvg: 3.4, improvement: '+0.6' },
    { month: 'Octubre', beforeAvg: 3.4, afterAvg: 3.7, improvement: '+0.3' },
    { month: 'Noviembre', beforeAvg: 3.7, afterAvg: 4.0, improvement: '+0.3' },
    { month: 'Diciembre', beforeAvg: 4.0, afterAvg: 4.2, improvement: '+0.2' },
    { month: 'Enero', beforeAvg: 4.2, afterAvg: 4.4, improvement: '+0.2' },
  ];

  const getImprovementColor = (improvement: string) => {
    const value = parseFloat(improvement.replace('+', ''));
    if (value >= 0.7) return 'text-green-600';
    if (value >= 0.4) return 'text-yellow-600';
    return 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Secretaría de Educación 🏛️
          </h1>
          <p className="text-gray-600 mt-1">
            Monitoreo global del programa de refuerzo académico
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filtrar Datos</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Exportar Reporte Global</span>
          </Button>
        </div>
      </div>

      {/* Global Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <School className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{globalStats.totalInstitutions}</p>
              <p className="text-sm text-gray-600">Instituciones</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{globalStats.totalStudents.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Estudiantes</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{globalStats.totalTeachers.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Profesores</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <TrendingUp className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-600">{globalStats.averageImprovement}</p>
              <p className="text-sm text-gray-600">Mejora Promedio</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Globe className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{globalStats.activePrograms}</p>
              <p className="text-sm text-gray-600">Programas Activos</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{globalStats.completionRate}%</p>
              <p className="text-sm text-gray-600">Tasa Éxito</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Regional Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="w-5 h-5 text-blue-600" />
              <span>Rendimiento Regional</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {regionalStats.map((region, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">{region.region}</h4>
                  <Badge variant="secondary">{region.avgGrade}</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Instituciones</p>
                    <p className="font-medium text-gray-900">{region.institutions}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Estudiantes</p>
                    <p className="font-medium text-gray-900">{region.students.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Mejora</p>
                    <p className={`font-medium ${getImprovementColor(region.improvement)}`}>
                      {region.improvement}
                    </p>
                  </div>
                </div>
                <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(region.avgGrade / 5) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Monthly Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-green-600" />
              <span>Progreso Mensual Global</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {monthlyProgress.map((month, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{month.month}</p>
                  <p className="text-sm text-gray-600">
                    {month.beforeAvg} → {month.afterAvg}
                  </p>
                </div>
                <div className="text-right">
                  <Badge variant="success" className="mb-1">
                    {month.afterAvg}
                  </Badge>
                  <p className="text-sm text-green-600 font-medium">
                    {month.improvement}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Institution Ranking */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-yellow-600" />
            <span>Ranking de Instituciones</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Posición</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Institución</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Región</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Estudiantes</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Promedio</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Mejora</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {institutionRanking.map((institution, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          index === 0 ? 'bg-yellow-100 text-yellow-600' :
                          index === 1 ? 'bg-gray-100 text-gray-600' :
                          index === 2 ? 'bg-orange-100 text-orange-600' :
                          'bg-gray-50 text-gray-500'
                        }`}>
                          {index + 1}
                        </div>
                        {index < 3 && <Award className="w-4 h-4 text-yellow-500" />}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-gray-900">{institution.name}</div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline">{institution.region}</Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{institution.students}</td>
                    <td className="py-3 px-4">
                      <Badge variant="secondary">{institution.avgGrade}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`font-medium ${getImprovementColor(institution.improvement)}`}>
                        {institution.improvement}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <Button size="sm" variant="outline">
                        Ver Reporte
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SecretaryDashboard;