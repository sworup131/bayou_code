import { TrafficIncident } from '../App';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AlertTriangle, Construction, Activity, XCircle, Trash2, MapPin, Clock } from 'lucide-react';

interface IncidentListProps {
  incidents: TrafficIncident[];
  onRemoveIncident: (id: string) => void;
}

export function IncidentList({ incidents, onRemoveIncident }: IncidentListProps) {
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
        return 'destructive';
      case 'medium':
        return 'default';
      case 'low':
        return 'secondary';
    }
  };

  const getTypeColor = (type: TrafficIncident['type']) => {
    switch (type) {
      case 'accident':
        return 'text-red-600 bg-red-50';
      case 'construction':
        return 'text-amber-600 bg-amber-50';
      case 'congestion':
        return 'text-orange-600 bg-orange-50';
      case 'closure':
        return 'text-slate-600 bg-slate-50';
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const minutes = Math.floor((Date.now() - timestamp.getTime()) / 60000);
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    return `${days} days ago`;
  };

  const sortedIncidents = [...incidents].sort((a, b) => {
    const severityOrder = { high: 0, medium: 1, low: 2 };
    return severityOrder[a.severity] - severityOrder[b.severity];
  });

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-slate-900 mb-1">Traffic Incidents</h2>
            <p className="text-sm text-slate-600">Monitor and manage all reported traffic incidents</p>
          </div>
          <Badge variant="outline" className="text-base px-4 py-2">
            {incidents.length} Active
          </Badge>
        </div>

        {incidents.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <Activity className="size-8 text-green-600" />
            </div>
            <h3 className="text-slate-900 mb-2">No Active Incidents</h3>
            <p className="text-slate-600">Traffic is flowing smoothly!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedIncidents.map(incident => {
              const Icon = getIncidentIcon(incident.type);
              
              return (
                <Card key={incident.id} className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${getTypeColor(incident.type)}`}>
                      <Icon className="size-6" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-slate-900">{incident.location}</h3>
                            <Badge variant={getSeverityColor(incident.severity)} className="capitalize">
                              {incident.severity}
                            </Badge>
                            <Badge variant="outline" className="capitalize">
                              {incident.type}
                            </Badge>
                          </div>
                          <p className="text-slate-600">{incident.description}</p>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onRemoveIncident(incident.id)}
                          className="text-slate-400 hover:text-red-600 shrink-0"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <Clock className="size-4" />
                          <span>{getTimeAgo(incident.timestamp)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="size-4" />
                          <span>Lat: {incident.coordinates.lat.toFixed(4)}, Lng: {incident.coordinates.lng.toFixed(4)}</span>
                        </div>
                        <span className="text-slate-400">•</span>
                        <span>Reported by {incident.reportedBy}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
