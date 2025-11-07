import { TrafficIncident } from '../App';
import { MapPin, AlertTriangle, Construction, Activity, XCircle } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface TrafficMapProps {
  incidents: TrafficIncident[];
}

export function TrafficMap({ incidents }: TrafficMapProps) {
  const getIncidentIcon = (type: TrafficIncident['type']) => {
    switch (type) {
      case 'accident':
        return AlertTriangle;
      case 'construction':
        return Construction;
      case 'congestion':
        return Activity;
      case 'closure':
        return XCircle;
    }
  };

  const getSeverityColor = (severity: TrafficIncident['severity']) => {
    switch (severity) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-amber-500';
      case 'low':
        return 'bg-yellow-500';
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const minutes = Math.floor((Date.now() - timestamp.getTime()) / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-slate-900">Live Traffic Map</h2>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-sm text-slate-600">High</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-sm text-slate-600">Medium</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-sm text-slate-600">Low</span>
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div className="relative bg-slate-100 rounded-lg overflow-hidden" style={{ height: '500px' }}>
          {/* Simulated Map Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300">
            {/* Grid lines to simulate map */}
            <svg className="w-full h-full opacity-20">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Road visualization */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-0 right-0 h-12 bg-slate-700 opacity-80 transform -skew-y-2" />
            <div className="absolute top-1/2 left-0 right-0 h-16 bg-slate-700 opacity-80" />
            <div className="absolute top-3/4 left-0 right-0 h-10 bg-slate-700 opacity-80 transform skew-y-1" />
            <div className="absolute top-0 bottom-0 left-1/3 w-12 bg-slate-700 opacity-80 transform -skew-x-2" />
            <div className="absolute top-0 bottom-0 right-1/4 w-14 bg-slate-700 opacity-80 transform skew-x-1" />
          </div>

          {/* Traffic Incidents */}
          {incidents.map((incident, index) => {
            const Icon = getIncidentIcon(incident.type);
            // Position based on coordinates (simplified visualization)
            const top = `${20 + (index * 25) % 60}%`;
            const left = `${15 + (index * 30) % 70}%`;
            
            return (
              <div
                key={incident.id}
                className="absolute group"
                style={{ top, left }}
              >
                <div className={`${getSeverityColor(incident.severity)} p-3 rounded-full shadow-lg animate-pulse cursor-pointer`}>
                  <Icon className="size-5 text-white" />
                </div>
                
                {/* Tooltip */}
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  <div className="bg-white rounded-lg shadow-xl p-3 w-64 border border-slate-200">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p className="text-slate-900">{incident.location}</p>
                      <Badge variant="outline" className="capitalize">{incident.type}</Badge>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{incident.description}</p>
                    <p className="text-xs text-slate-500">{getTimeAgo(incident.timestamp)}</p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border border-slate-200">
            <p className="text-sm mb-2 text-slate-600">Incident Types</p>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm">
                <AlertTriangle className="size-4 text-red-600" />
                <span className="text-slate-700">Accident</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Construction className="size-4 text-amber-600" />
                <span className="text-slate-700">Construction</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Activity className="size-4 text-orange-600" />
                <span className="text-slate-700">Congestion</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <XCircle className="size-4 text-slate-600" />
                <span className="text-slate-700">Closure</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Active Alerts */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="size-5 text-blue-600" />
          <h3 className="text-slate-900">Active Traffic Alerts</h3>
          <Badge>{incidents.length}</Badge>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {incidents.slice(0, 3).map(incident => (
            <div key={incident.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-start gap-2">
                <div className={`${getSeverityColor(incident.severity)} p-1.5 rounded`}>
                  {(() => {
                    const Icon = getIncidentIcon(incident.type);
                    return <Icon className="size-3 text-white" />;
                  })()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-900 truncate">{incident.location}</p>
                  <p className="text-xs text-slate-600">{getTimeAgo(incident.timestamp)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
