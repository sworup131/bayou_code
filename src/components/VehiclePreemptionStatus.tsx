import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, Clock, AlertTriangle, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface PreemptedIntersection {
  id: string;
  name: string;
  status: 'preempted' | 'scheduled' | 'conflict';
  greenDuration: number;
  timeRemaining?: number;
  distance: number;
}

interface VehiclePreemptionStatusProps {
  emergencyActive: boolean;
}

export function VehiclePreemptionStatus({ emergencyActive }: VehiclePreemptionStatusProps) {
  const [intersections, setIntersections] = useState<PreemptedIntersection[]>([
    { id: '1', name: 'Main St & 1st Ave', status: 'preempted', greenDuration: 45, timeRemaining: 42, distance: 0.2 },
    { id: '2', name: 'Main St & 5th Ave', status: 'scheduled', greenDuration: 45, distance: 0.8 },
    { id: '3', name: 'Park Blvd & Main', status: 'scheduled', greenDuration: 45, distance: 1.5 },
    { id: '4', name: 'Hospital Dr & Park', status: 'conflict', greenDuration: 30, distance: 2.1 },
  ]);

  // Simulate countdown for preempted lights
  useEffect(() => {
    if (emergencyActive) {
      const interval = setInterval(() => {
        setIntersections(prev => prev.map(int => {
          if (int.status === 'preempted' && int.timeRemaining && int.timeRemaining > 0) {
            return { ...int, timeRemaining: int.timeRemaining - 1 };
          }
          return int;
        }));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [emergencyActive]);

  const getStatusIcon = (status: PreemptedIntersection['status']) => {
    switch (status) {
      case 'preempted':
        return <CheckCircle className="size-5 text-green-600" />;
      case 'scheduled':
        return <Clock className="size-5 text-blue-600" />;
      case 'conflict':
        return <AlertTriangle className="size-5 text-orange-600" />;
    }
  };

  const getStatusColor = (status: PreemptedIntersection['status']) => {
    switch (status) {
      case 'preempted':
        return 'border-green-200 bg-green-50';
      case 'scheduled':
        return 'border-blue-200 bg-blue-50';
      case 'conflict':
        return 'border-orange-200 bg-orange-50';
    }
  };

  const getStatusBadge = (status: PreemptedIntersection['status']) => {
    switch (status) {
      case 'preempted':
        return { variant: 'default' as const, text: 'Active', class: 'bg-green-600' };
      case 'scheduled':
        return { variant: 'secondary' as const, text: 'Scheduled', class: 'bg-blue-600' };
      case 'conflict':
        return { variant: 'destructive' as const, text: 'Conflict', class: '' };
    }
  };

  if (!emergencyActive) {
    return (
      <div className="container mx-auto p-4 sm:p-6 max-w-4xl">
        <Card className="p-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-100 mb-4">
              <Clock className="size-10 text-slate-400" />
            </div>
            <h3 className="text-slate-900 mb-2">No Active Emergency</h3>
            <p className="text-slate-600">Preemption status will appear when emergency mode is activated</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-4xl">
      <div className="space-y-4">
        {/* Summary Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <CheckCircle className="size-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-slate-600">Preempted</p>
                <p className="text-slate-900">{intersections.filter(i => i.status === 'preempted').length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Clock className="size-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-slate-600">Scheduled</p>
                <p className="text-slate-900">{intersections.filter(i => i.status === 'scheduled').length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <AlertTriangle className="size-5 text-orange-600" />
              </div>
              <div>
                <p className="text-xs text-slate-600">Conflicts</p>
                <p className="text-slate-900">{intersections.filter(i => i.status === 'conflict').length}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Intersection List */}
        <Card className="p-6">
          <h3 className="text-slate-900 mb-4">Intersection Status</h3>
          <div className="space-y-3">
            {intersections.map((intersection, index) => {
              const badge = getStatusBadge(intersection.status);
              
              return (
                <motion.div
                  key={intersection.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`p-4 border-2 ${getStatusColor(intersection.status)}`}>
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        {getStatusIcon(intersection.status)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <h4 className="text-slate-900 mb-1">{intersection.name}</h4>
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <MapPin className="size-3" />
                              <span>{intersection.distance} miles ahead</span>
                            </div>
                          </div>
                          <Badge variant={badge.variant} className={badge.class}>
                            {badge.text}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-600 text-xs mb-1">Green Duration</p>
                            <p className="text-slate-900">{intersection.greenDuration} seconds</p>
                          </div>
                          {intersection.timeRemaining !== undefined && (
                            <div>
                              <p className="text-slate-600 text-xs mb-1">Time Remaining</p>
                              <motion.p
                                className="text-green-600"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ repeat: Infinity, duration: 1 }}
                              >
                                {intersection.timeRemaining}s
                              </motion.p>
                            </div>
                          )}
                        </div>

                        {intersection.status === 'conflict' && (
                          <div className="mt-3 p-2 bg-orange-100 rounded border border-orange-200">
                            <p className="text-xs text-orange-800">
                              ⚠️ Another emergency vehicle detected. Reduced green time may apply.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </Card>

        {/* Tips */}
        <Card className="p-6 bg-blue-50 border-blue-200">
          <div className="flex gap-3">
            <div className="text-blue-600 text-xl">💡</div>
            <div>
              <h4 className="text-blue-900 mb-2">Preemption Tips</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Green lights are held for the indicated duration</li>
                <li>• Always maintain awareness of other traffic</li>
                <li>• Conflicts are resolved by traffic control automatically</li>
                <li>• Preemption ends when you pass the intersection</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
