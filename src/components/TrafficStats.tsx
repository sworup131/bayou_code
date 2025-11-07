import { TrafficIncident, RouteInfo } from '../App';
import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { TrendingUp, AlertTriangle, Clock, Activity } from 'lucide-react';

interface TrafficStatsProps {
  incidents: TrafficIncident[];
  routes: RouteInfo[];
}

export function TrafficStats({ incidents, routes }: TrafficStatsProps) {
  // Calculate incident type distribution
  const incidentTypeData = [
    { name: 'Accidents', value: incidents.filter(i => i.type === 'accident').length, color: '#ef4444' },
    { name: 'Construction', value: incidents.filter(i => i.type === 'construction').length, color: '#f59e0b' },
    { name: 'Congestion', value: incidents.filter(i => i.type === 'congestion').length, color: '#f97316' },
    { name: 'Closures', value: incidents.filter(i => i.type === 'closure').length, color: '#64748b' },
  ];

  // Calculate severity distribution
  const severityData = [
    { name: 'High', value: incidents.filter(i => i.severity === 'high').length },
    { name: 'Medium', value: incidents.filter(i => i.severity === 'medium').length },
    { name: 'Low', value: incidents.filter(i => i.severity === 'low').length },
  ];

  // Traffic flow by hour (mock data)
  const hourlyTrafficData = [
    { hour: '6 AM', traffic: 45 },
    { hour: '8 AM', traffic: 85 },
    { hour: '10 AM', traffic: 60 },
    { hour: '12 PM', traffic: 70 },
    { hour: '2 PM', traffic: 55 },
    { hour: '4 PM', traffic: 75 },
    { hour: '6 PM', traffic: 90 },
    { hour: '8 PM', traffic: 40 },
  ];

  const avgDelay = routes.reduce((sum, route) => {
    const delay = parseInt(route.trafficDelay.replace(/[^0-9]/g, ''));
    return sum + delay;
  }, 0) / routes.length;

  return (
    <div className="space-y-4">
      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertTriangle className="size-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Active Incidents</p>
              <p className="text-slate-900">{incidents.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-amber-100 p-3 rounded-lg">
              <Clock className="size-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Avg Delay</p>
              <p className="text-slate-900">{avgDelay.toFixed(0)} min</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Activity className="size-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Traffic Flow</p>
              <p className="text-slate-900">Moderate</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="size-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Clear Routes</p>
              <p className="text-slate-900">{routes.filter(r => r.status === 'clear').length}/{routes.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-slate-900 mb-4">Incident Types</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={incidentTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {incidentTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-slate-900 mb-4">Severity Levels</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={severityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
              />
              <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-slate-900 mb-4">Traffic Flow by Time of Day</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={hourlyTrafficData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="hour" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
            />
            <Line 
              type="monotone" 
              dataKey="traffic" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6">
        <h3 className="text-slate-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {incidents.slice(0, 5).map(incident => {
            const minutes = Math.floor((Date.now() - incident.timestamp.getTime()) / 60000);
            return (
              <div key={incident.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <p className="text-sm text-slate-900 flex-1">{incident.location}</p>
                <p className="text-xs text-slate-500">{minutes}m ago</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
