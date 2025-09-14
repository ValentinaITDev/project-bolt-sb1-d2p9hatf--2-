import React from 'react';
import { 
  Users, 
  School, 
  BarChart3, 
  Settings, 
  Plus,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../stores/authStore';

const AdminDashboard: React.FC = () => {
  const { user } = useAuthStore();

  const systemStats = {
    totalUsers: 15847,
    totalInstitutions: 456,
    activeStudents: 12583,
    activeTeachers: 1203,
    monthlyGrowth: '+12.5%',
    systemUptime: '99.9%'
  };

  const recentActivity = [
    { type: 'user_created', message: 'Nuevo profesor registrado: Carlos García', time: '2 min' },
    { type: 'institution_added', message: 'Nueva institución: Colegio San Martín', time: '15 min' },
    { type: 'system_update', message: 'Actualización del sistema completada', time: '1 hora' },
    { type: 'report_generated', message: 'Reporte mensual generado', time: '2 horas' },
  ];

  const institutionStats = [
    { name: 'I.E. San José', students: 485, teachers: 28, avgGrade: 4.2, status: 'active' },
    { name: 'Colegio Santa María', students: 623, teachers: 35, avgGrade: 3.8, status: 'active' },
    { name: 'I.E. Bolívar', students: 412, teachers: 24, avgGrade: 4.0, status: 'warning' },
    { name: 'Colegio Moderno', students: 356, teachers: 22, avgGrade: 4.1, status: 'active' },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_created':
        return <Users className="w-4 h-4 text-blue-600" />;
      case 'institution_added':
        return <School className="w-4 h-4 text-green-600" />;
      case 'system_update':
        return <Settings className="w-4 h-4 text-purple-600" />;
      case 'report_generated':
        return <BarChart3 className="w-4 h-4 text-orange-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Activo</Badge>;
      case 'warning':
        return <Badge variant="warning">Atención</Badge>;
      case 'inactive':
        return <Badge variant="destructive">Inactivo</Badge>;
      default:
        return <Badge variant="secondary">Desconocido</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Panel de Administración 🛠️
          </h1>
          <p className="text-gray-600 mt-1">
            Gestiona usuarios, instituciones y configuración del sistema
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Settings className="w-4 h-4" />
            <span>Configuración</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Nueva Institución</span>
          </Button>
        </div>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{systemStats.totalUsers.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Total Usuarios</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <School className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{systemStats.totalInstitutions}</p>
              <p className="text-sm text-gray-600">Instituciones</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{systemStats.activeStudents.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Estudiantes</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{systemStats.activeTeachers.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Profesores</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <TrendingUp className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-600">{systemStats.monthlyGrowth}</p>
              <p className="text-sm text-gray-600">Crecimiento</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <CheckCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{systemStats.systemUptime}</p>
              <p className="text-sm text-gray-600">Uptime</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <span>Actividad Reciente</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="p-1 bg-white rounded">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500 mt-1">Hace {activity.time}</p>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              Ver Actividad Completa
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="w-5 h-5 text-purple-600" />
              <span>Acciones Rápidas</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Users className="w-4 h-4 mr-2" />
              Gestionar Usuarios
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <School className="w-4 h-4 mr-2" />
              Administrar Instituciones
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Generar Reportes
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Configuración del Sistema
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <AlertCircle className="w-4 h-4 mr-2" />
              Monitoreo del Sistema
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              Backup y Restauración
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Institution Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <School className="w-5 h-5 text-green-600" />
            <span>Resumen de Instituciones</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Institución</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Estudiantes</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Profesores</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Promedio</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Estado</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {institutionStats.map((institution, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="font-medium text-gray-900">{institution.name}</div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{institution.students}</td>
                    <td className="py-3 px-4 text-gray-600">{institution.teachers}</td>
                    <td className="py-3 px-4">
                      <Badge variant="secondary">{institution.avgGrade}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(institution.status)}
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
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;