import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { FileText, Download, Search, Filter, Clock, Ambulance, TruckIcon, Radio, AlertTriangle } from 'lucide-react';

interface LogEntry {
  id: string;
  timestamp: Date;
  vehicleId: string;
  vehicleType: 'ambulance' | 'fire';
  eventType: 'preemption_start' | 'preemption_end' | 'intersection_preempted' | 'conflict' | 'override';
  description: string;
  duration?: number;
  location: string;
}

export function DispatcherLogs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const logs: LogEntry[] = [
    {
      id: '1',
      timestamp: new Date(Date.now() - 5 * 60000),
      vehicleId: 'AMB-01',
      vehicleType: 'ambulance',
      eventType: 'preemption_start',
      description: 'Emergency preemption activated',
      location: 'Downtown District',
    },
    {
      id: '2',
      timestamp: new Date(Date.now() - 4 * 60000),
      vehicleId: 'AMB-01',
      vehicleType: 'ambulance',
      eventType: 'intersection_preempted',
      description: 'Traffic light preempted at Main St & 1st Ave',
      duration: 45,
      location: 'Main St & 1st Ave',
    },
    {
      id: '3',
      timestamp: new Date(Date.now() - 3 * 60000),
      vehicleId: 'FIR-05',
      vehicleType: 'fire',
      eventType: 'preemption_start',
      description: 'Emergency preemption activated',
      location: 'North District',
    },
    {
      id: '4',
      timestamp: new Date(Date.now() - 3 * 60000),
      vehicleId: 'AMB-01',
      vehicleType: 'ambulance',
      eventType: 'conflict',
      description: 'Conflict detected with FIR-05 at Park Blvd intersection',
      location: 'Park Blvd & Main',
    },
    {
      id: '5',
      timestamp: new Date(Date.now() - 2 * 60000),
      vehicleId: 'FIR-05',
      vehicleType: 'fire',
      eventType: 'intersection_preempted',
      description: 'Traffic light preempted at 5th Ave & Park',
      duration: 50,
      location: '5th Ave & Park',
    },
    {
      id: '6',
      timestamp: new Date(Date.now() - 1 * 60000),
      vehicleId: 'AMB-01',
      vehicleType: 'ambulance',
      eventType: 'preemption_end',
      description: 'Emergency preemption completed successfully',
      duration: 480,
      location: 'General Hospital',
    },
    {
      id: '7',
      timestamp: new Date(Date.now() - 30000),
      vehicleId: 'System',
      vehicleType: 'ambulance',
      eventType: 'override',
      description: 'Manual override by Dispatcher-03 for intersection Main & 7th',
      location: 'Main St & 7th Ave',
    },
  ];

  const getEventIcon = (eventType: LogEntry['eventType']) => {
    switch (eventType) {
      case 'preemption_start':
        return <Radio className="size-4 text-green-600" />;
      case 'preemption_end':
        return <Radio className="size-4 text-blue-600" />;
      case 'intersection_preempted':
        return <Radio className="size-4 text-green-600" />;
      case 'conflict':
        return <AlertTriangle className="size-4 text-orange-600" />;
      case 'override':
        return <AlertTriangle className="size-4 text-purple-600" />;
    }
  };

  const getEventBadge = (eventType: LogEntry['eventType']) => {
    switch (eventType) {
      case 'preemption_start':
        return { variant: 'default' as const, text: 'Started', class: 'bg-green-600' };
      case 'preemption_end':
        return { variant: 'default' as const, text: 'Completed', class: 'bg-blue-600' };
      case 'intersection_preempted':
        return { variant: 'secondary' as const, text: 'Preempted', class: '' };
      case 'conflict':
        return { variant: 'default' as const, text: 'Conflict', class: 'bg-orange-600' };
      case 'override':
        return { variant: 'default' as const, text: 'Override', class: 'bg-purple-600' };
    }
  };

  const getVehicleIcon = (vehicleType: LogEntry['vehicleType']) => {
    return vehicleType === 'ambulance' ? Ambulance : TruckIcon;
  };

  // Summary stats
  const totalPreemptions = logs.filter(l => l.eventType === 'preemption_start').length;
  const totalConflicts = logs.filter(l => l.eventType === 'conflict').length;
  const avgDuration = logs
    .filter(l => l.eventType === 'preemption_end' && l.duration)
    .reduce((sum, l) => sum + (l.duration || 0), 0) / 
    logs.filter(l => l.eventType === 'preemption_end' && l.duration).length;

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Radio className="size-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Preemptions</p>
              <p className="text-slate-900">{totalPreemptions}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <AlertTriangle className="size-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Conflicts</p>
              <p className="text-slate-900">{totalConflicts}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Clock className="size-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Avg Duration</p>
              <p className="text-slate-900">{Math.round(avgDuration)}s</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <FileText className="size-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Events</p>
              <p className="text-slate-900">{logs.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
              <Input
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-40">
                <Filter className="size-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Events</SelectItem>
                <SelectItem value="preemption">Preemptions</SelectItem>
                <SelectItem value="conflict">Conflicts</SelectItem>
                <SelectItem value="override">Overrides</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="size-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </Card>

      {/* Logs List */}
      <Card className="p-6">
        <h3 className="text-slate-900 mb-4">Event Log</h3>
        <div className="space-y-3">
          {logs.map(log => {
            const VehicleIcon = getVehicleIcon(log.vehicleType);
            const badge = getEventBadge(log.eventType);
            
            return (
              <Card key={log.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex items-center gap-2">
                    {getEventIcon(log.eventType)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex items-center gap-1">
                            {log.vehicleId !== 'System' && (
                              <>
                                <VehicleIcon className="size-4 text-slate-600" />
                                <span className="text-slate-900">{log.vehicleId}</span>
                              </>
                            )}
                            {log.vehicleId === 'System' && (
                              <span className="text-slate-900">System</span>
                            )}
                          </div>
                          <Badge variant={badge.variant} className={badge.class}>
                            {badge.text}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600">{log.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <div className="flex items-center gap-1">
                        <Clock className="size-3" />
                        <span>{log.timestamp.toLocaleTimeString()}</span>
                      </div>
                      <span>•</span>
                      <span>{log.location}</span>
                      {log.duration && (
                        <>
                          <span>•</span>
                          <span>Duration: {log.duration}s</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
