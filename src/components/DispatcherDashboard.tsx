import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Ambulance, TruckIcon, MapPin, Clock, Radio, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface Vehicle {
  id: string;
  type: 'ambulance' | 'fire';
  callSign: string;
  status: 'active' | 'idle' | 'emergency';
  location: string;
  destination: string;
  speed: number;
  eta: number;
  position: { x: string; y: string };
}

interface DispatcherDashboardProps {
  selectedVehicleId: string | null;
  onSelectVehicle: (id: string) => void;
}

export function DispatcherDashboard({ selectedVehicleId, onSelectVehicle }: DispatcherDashboardProps) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([
    { id: '1', type: 'ambulance', callSign: 'AMB-01', status: 'emergency', location: 'Downtown', destination: 'General Hospital', speed: 45, eta: 5, position: { x: '30%', y: '40%' } },
    { id: '2', type: 'fire', callSign: 'FIR-05', status: 'emergency', location: 'North District', destination: '5th Ave Fire', speed: 52, eta: 3, position: { x: '60%', y: '30%' } },
    { id: '3', type: 'ambulance', callSign: 'AMB-03', status: 'idle', location: 'Station 2', destination: '-', speed: 0, eta: 0, position: { x: '20%', y: '70%' } },
    { id: '4', type: 'fire', callSign: 'FIR-12', status: 'active', location: 'West Side', destination: 'Station 5', speed: 28, eta: 8, position: { x: '75%', y: '65%' } },
  ]);

  const [intersections] = useState([
    { id: '1', position: { x: '25%', y: '35%' }, status: 'preempted', vehicleId: '1' },
    { id: '2', position: { x: '45%', y: '45%' }, status: 'normal', vehicleId: null },
    { id: '3', position: { x: '65%', y: '25%' }, status: 'preempted', vehicleId: '2' },
    { id: '4', position: { x: '70%', y: '60%' }, status: 'normal', vehicleId: null },
    { id: '5', position: { x: '35%', y: '65%' }, status: 'normal', vehicleId: null },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles(prev => prev.map(v => {
        if (v.status === 'emergency') {
          return {
            ...v,
            speed: v.speed + (Math.random() - 0.5) * 5,
            eta: Math.max(1, v.eta - 0.1),
          };
        }
        return v;
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const activeEmergencies = vehicles.filter(v => v.status === 'emergency').length;
  const totalPreempted = intersections.filter(i => i.status === 'preempted').length;

  const getVehicleIcon = (type: Vehicle['type']) => {
    return type === 'ambulance' ? Ambulance : TruckIcon;
  };

  const getStatusColor = (status: Vehicle['status']) => {
    switch (status) {
      case 'emergency':
        return 'bg-red-500';
      case 'active':
        return 'bg-blue-500';
      case 'idle':
        return 'bg-slate-400';
    }
  };

  const getStatusBadge = (status: Vehicle['status']) => {
    switch (status) {
      case 'emergency':
        return { variant: 'destructive' as const, text: 'Emergency' };
      case 'active':
        return { variant: 'default' as const, text: 'Active' };
      case 'idle':
        return { variant: 'secondary' as const, text: 'Idle' };
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Stats Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <Activity className="size-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Active Emergencies</p>
              <p className="text-slate-900">{activeEmergencies}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Radio className="size-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Preempted Lights</p>
              <p className="text-slate-900">{totalPreempted}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Ambulance className="size-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Vehicles</p>
              <p className="text-slate-900">{vehicles.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Clock className="size-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Avg Response Time</p>
              <p className="text-slate-900">4.2 min</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Map View */}
      <Card className="p-6">
        <div className="mb-4">
          <h3 className="text-slate-900">Live Map Overview</h3>
          <p className="text-sm text-slate-600">Real-time tracking of all emergency vehicles and intersection status</p>
        </div>

        <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl overflow-hidden" style={{ height: '600px' }}>
          {/* Grid Background */}
          <svg className="w-full h-full absolute inset-0 opacity-20">
            <defs>
              <pattern id="dispatcher-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dispatcher-grid)" />
          </svg>

          {/* Roads */}
          <div className="absolute inset-0">
            <div className="absolute top-[35%] left-0 right-0 h-12 bg-slate-700 opacity-70" />
            <div className="absolute top-[60%] left-0 right-0 h-10 bg-slate-700 opacity-70" />
            <div className="absolute top-0 bottom-0 left-[25%] w-12 bg-slate-700 opacity-70" />
            <div className="absolute top-0 bottom-0 left-[65%] w-10 bg-slate-700 opacity-70" />
          </div>

          {/* Intersections */}
          {intersections.map(intersection => (
            <div
              key={intersection.id}
              className="absolute"
              style={{ left: intersection.position.x, top: intersection.position.y }}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 ${
                intersection.status === 'preempted' ? 'bg-green-500 shadow-lg shadow-green-500/50' : 'bg-red-500'
              }`}>
                <div className="text-white text-xs">🚦</div>
              </div>
            </div>
          ))}

          {/* Vehicles */}
          {vehicles.map(vehicle => {
            const VehicleIcon = getVehicleIcon(vehicle.type);
            
            return (
              <motion.div
                key={vehicle.id}
                className="absolute cursor-pointer group"
                style={{ left: vehicle.position.x, top: vehicle.position.y }}
                animate={{
                  scale: selectedVehicleId === vehicle.id ? 1.2 : 1,
                }}
                whileHover={{ scale: 1.15 }}
                onClick={() => onSelectVehicle(vehicle.id)}
              >
                <div className={`${getStatusColor(vehicle.status)} p-3 rounded-full shadow-xl transform -translate-x-1/2 -translate-y-1/2 ${
                  vehicle.status === 'emergency' ? 'animate-pulse' : ''
                }`}>
                  <VehicleIcon className="size-5 text-white" />
                </div>
                
                {/* Tooltip */}
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  <div className="bg-white rounded-lg shadow-xl p-3 w-48 border border-slate-200">
                    <p className="text-slate-900 mb-1">{vehicle.callSign}</p>
                    <p className="text-xs text-slate-600">{vehicle.location}</p>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="text-slate-600">Speed:</span>
                      <span className="text-slate-900">{Math.round(vehicle.speed)} mph</span>
                    </div>
                    {vehicle.status === 'emergency' && (
                      <div className="mt-1 flex items-center justify-between text-xs">
                        <span className="text-slate-600">ETA:</span>
                        <span className="text-red-600">{Math.round(vehicle.eta)} min</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Legend */}
          <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-3 border border-slate-200">
            <p className="text-sm mb-2 text-slate-700">Status</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-slate-700">Emergency</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-slate-700">Active</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-slate-400" />
                <span className="text-slate-700">Idle</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Vehicle List */}
      <Card className="p-6">
        <h3 className="text-slate-900 mb-4">Active Vehicles</h3>
        <div className="space-y-3">
          {vehicles.map(vehicle => {
            const VehicleIcon = getVehicleIcon(vehicle.type);
            const badge = getStatusBadge(vehicle.status);
            
            return (
              <Card
                key={vehicle.id}
                className={`p-4 cursor-pointer hover:shadow-md transition-all ${
                  selectedVehicleId === vehicle.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => onSelectVehicle(vehicle.id)}
              >
                <div className="flex items-center gap-4">
                  <div className={`${getStatusColor(vehicle.status)} p-3 rounded-lg`}>
                    <VehicleIcon className="size-6 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-slate-900">{vehicle.callSign}</h4>
                      <Badge variant={badge.variant}>{badge.text}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="size-3" />
                        <span>{vehicle.location}</span>
                      </div>
                      {vehicle.status === 'emergency' && (
                        <>
                          <span>→</span>
                          <span>{vehicle.destination}</span>
                        </>
                      )}
                    </div>
                  </div>
                  
                  {vehicle.status === 'emergency' && (
                    <div className="text-right">
                      <p className="text-sm text-slate-600">ETA</p>
                      <p className="text-red-600">{Math.round(vehicle.eta)} min</p>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
