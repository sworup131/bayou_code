import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Navigation, Clock, Gauge, Radio } from 'lucide-react';
import { motion } from 'motion/react';

interface VehicleRouteMapProps {
  emergencyActive: boolean;
  speed: number;
  eta: number;
}

interface MapIntersection {
  id: string;
  name: string;
  position: { x: string; y: string };
  status: 'normal' | 'preempted' | 'approaching';
  greenDuration?: number;
  distance?: number;
}

export function VehicleRouteMap({ emergencyActive, speed, eta }: VehicleRouteMapProps) {
  const [vehiclePosition, setVehiclePosition] = useState(10);
  const [intersections, setIntersections] = useState<MapIntersection[]>([
    { id: '1', name: 'Main St & 1st Ave', position: { x: '25%', y: '30%' }, status: 'normal', distance: 2.1 },
    { id: '2', name: 'Main St & 5th Ave', position: { x: '40%', y: '30%' }, status: 'normal', distance: 1.5 },
    { id: '3', name: 'Park Blvd & Main', position: { x: '55%', y: '45%' }, status: 'normal', distance: 0.8 },
    { id: '4', name: 'Hospital Dr & Park', position: { x: '70%', y: '60%' }, status: 'normal', distance: 0.3 },
  ]);

  // Simulate vehicle movement
  useEffect(() => {
    if (emergencyActive) {
      const interval = setInterval(() => {
        setVehiclePosition(prev => {
          const newPos = prev + 2;
          return newPos > 90 ? 10 : newPos;
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [emergencyActive]);

  // Update intersection status based on vehicle position
  useEffect(() => {
    if (emergencyActive) {
      setIntersections(prev => prev.map((intersection, index) => {
        const intersectionPos = 20 + (index * 20);
        const distanceToVehicle = intersectionPos - vehiclePosition;
        
        if (distanceToVehicle < 10 && distanceToVehicle > -5) {
          return { ...intersection, status: 'preempted', greenDuration: 45 };
        } else if (distanceToVehicle < 20 && distanceToVehicle >= 10) {
          return { ...intersection, status: 'approaching' };
        } else {
          return { ...intersection, status: 'normal' };
        }
      }));
    } else {
      setIntersections(prev => prev.map(int => ({ ...int, status: 'normal' })));
    }
  }, [vehiclePosition, emergencyActive]);

  const getIntersectionColor = (status: MapIntersection['status']) => {
    switch (status) {
      case 'preempted':
        return 'bg-green-500 shadow-lg shadow-green-500/50';
      case 'approaching':
        return 'bg-yellow-500 shadow-lg shadow-yellow-500/50';
      default:
        return 'bg-red-500';
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-6xl">
      <div className="space-y-4">
        {/* Status Bar */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Gauge className="size-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-slate-600">Speed</p>
                <p className="text-slate-900">{Math.round(speed)} mph</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Clock className="size-5 text-orange-600" />
              </div>
              <div>
                <p className="text-xs text-slate-600">ETA</p>
                <p className="text-slate-900">{Math.round(eta)} min</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${emergencyActive ? 'bg-green-100' : 'bg-slate-100'}`}>
                <Radio className={`size-5 ${emergencyActive ? 'text-green-600' : 'text-slate-400'}`} />
              </div>
              <div>
                <p className="text-xs text-slate-600">Preemption</p>
                <p className="text-slate-900">{emergencyActive ? 'Active' : 'Inactive'}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Map View */}
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-slate-900">Route Map</h3>
            <Badge variant={emergencyActive ? 'default' : 'outline'} className={emergencyActive ? 'bg-green-600' : ''}>
              {emergencyActive ? 'Emergency Route Active' : 'Standby'}
            </Badge>
          </div>

          <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl overflow-hidden" style={{ height: '500px' }}>
            {/* Grid Background */}
            <svg className="w-full h-full absolute inset-0 opacity-20">
              <defs>
                <pattern id="route-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#route-grid)" />
            </svg>

            {/* Roads */}
            <div className="absolute inset-0">
              {/* Main horizontal road */}
              <div className="absolute top-[30%] left-0 right-0 h-16 bg-slate-700 opacity-80" />
              {/* Diagonal road */}
              <div className="absolute top-[30%] left-[40%] w-16 h-96 bg-slate-700 opacity-80 transform rotate-45 origin-top-left" />
              {/* Hospital area */}
              <div className="absolute top-[55%] right-[15%] w-32 h-32 bg-red-100 border-4 border-red-400 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl mb-1">🏥</div>
                  <div className="text-xs text-red-700">Hospital</div>
                </div>
              </div>
            </div>

            {/* Route Line */}
            {emergencyActive && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <motion.path
                  d="M 50 150 L 250 150 L 400 300 L 550 450"
                  stroke="#3b82f6"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray="10,5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2 }}
                />
              </svg>
            )}

            {/* Intersections */}
            {intersections.map((intersection, index) => (
              <motion.div
                key={intersection.id}
                className="absolute group"
                style={{ left: intersection.position.x, top: intersection.position.y }}
                animate={{
                  scale: intersection.status === 'preempted' ? [1, 1.1, 1] : 1,
                }}
                transition={{ repeat: intersection.status === 'preempted' ? Infinity : 0, duration: 1 }}
              >
                <div className={`w-10 h-10 rounded-full ${getIntersectionColor(intersection.status)} flex items-center justify-center cursor-pointer transform -translate-x-1/2 -translate-y-1/2`}>
                  <div className="text-white">🚦</div>
                </div>
                
                {/* Tooltip */}
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  <div className="bg-white rounded-lg shadow-xl p-3 w-56 border border-slate-200">
                    <p className="text-slate-900 mb-2">{intersection.name}</p>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Status:</span>
                        <span className="capitalize text-slate-900">{intersection.status}</span>
                      </div>
                      {intersection.greenDuration && (
                        <div className="flex justify-between">
                          <span className="text-slate-600">Green Time:</span>
                          <span className="text-green-600">{intersection.greenDuration}s</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-slate-600">Distance:</span>
                        <span className="text-slate-900">{intersection.distance} mi</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Vehicle Position */}
            {emergencyActive && (
              <motion.div
                className="absolute"
                style={{ left: `${vehiclePosition}%`, top: '30%' }}
                animate={{ y: [-2, 2, -2] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                <div className="bg-red-600 p-3 rounded-full shadow-xl transform -translate-x-1/2 -translate-y-1/2">
                  <Navigation className="size-6 text-white" />
                </div>
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <Badge className="bg-red-600">Your Location</Badge>
                </div>
              </motion.div>
            )}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border border-slate-200">
              <p className="text-sm mb-2 text-slate-700">Traffic Light Status</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 rounded-full bg-green-500" />
                  <span className="text-slate-700">Preempted (Green)</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 rounded-full bg-yellow-500" />
                  <span className="text-slate-700">Approaching</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 rounded-full bg-red-500" />
                  <span className="text-slate-700">Normal Operation</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
