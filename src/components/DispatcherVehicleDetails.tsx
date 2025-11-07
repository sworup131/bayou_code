import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Ambulance, MapPin, Clock, Gauge, Radio, Ban, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface DispatcherVehicleDetailsProps {
  vehicleId: string;
  onClose: () => void;
}

export function DispatcherVehicleDetails({ vehicleId, onClose }: DispatcherVehicleDetailsProps) {
  // Mock vehicle data - in real app would fetch based on vehicleId
  const vehicle = {
    id: vehicleId,
    type: 'ambulance',
    callSign: 'AMB-01',
    status: 'emergency',
    location: 'Main St & 3rd Ave',
    destination: 'General Hospital',
    speed: 45,
    eta: 5,
    driver: 'John Smith',
    startTime: new Date(Date.now() - 8 * 60000),
    preemptedIntersections: 3,
    remainingIntersections: 2,
  };

  const route = [
    { id: '1', name: 'Main St & 1st Ave', status: 'passed', time: '2m ago' },
    { id: '2', name: 'Main St & 3rd Ave', status: 'current', time: 'Now' },
    { id: '3', name: 'Main St & 5th Ave', status: 'upcoming', time: 'In 1m' },
    { id: '4', name: 'Park Blvd & Main', status: 'upcoming', time: 'In 3m' },
    { id: '5', name: 'Hospital Dr', status: 'destination', time: 'In 5m' },
  ];

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed right-0 top-[88px] bottom-0 w-full sm:w-96 bg-white border-l border-slate-200 shadow-2xl overflow-y-auto z-30"
    >
      <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between z-10">
        <div>
          <h3 className="text-slate-900">{vehicle.callSign}</h3>
          <p className="text-sm text-slate-600">Vehicle Details</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="size-5" />
        </Button>
      </div>

      <div className="p-4 space-y-4">
        {/* Vehicle Info */}
        <Card className="p-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <Ambulance className="size-8 text-red-600" />
            </div>
            <div className="flex-1">
              <h4 className="text-slate-900">{vehicle.callSign}</h4>
              <p className="text-sm text-slate-600 capitalize">{vehicle.type}</p>
            </div>
            <Badge variant="destructive">Emergency</Badge>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Driver:</span>
              <span className="text-slate-900">{vehicle.driver}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Start Time:</span>
              <span className="text-slate-900">{vehicle.startTime.toLocaleTimeString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Duration:</span>
              <span className="text-slate-900">8 minutes</span>
            </div>
          </div>
        </Card>

        {/* Real-time Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Gauge className="size-4 text-blue-600" />
              <p className="text-xs text-slate-600">Speed</p>
            </div>
            <p className="text-slate-900">{vehicle.speed} mph</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="size-4 text-orange-600" />
              <p className="text-xs text-slate-600">ETA</p>
            </div>
            <p className="text-red-600">{vehicle.eta} min</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Radio className="size-4 text-green-600" />
              <p className="text-xs text-slate-600">Preempted</p>
            </div>
            <p className="text-slate-900">{vehicle.preemptedIntersections}</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="size-4 text-purple-600" />
              <p className="text-xs text-slate-600">Remaining</p>
            </div>
            <p className="text-slate-900">{vehicle.remainingIntersections}</p>
          </Card>
        </div>

        {/* Location */}
        <Card className="p-4">
          <h4 className="text-slate-900 mb-3">Location</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="size-4 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-slate-600">Current</p>
                <p className="text-slate-900">{vehicle.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="size-4 text-red-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-slate-600">Destination</p>
                <p className="text-slate-900">{vehicle.destination}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Route Progress */}
        <Card className="p-4">
          <h4 className="text-slate-900 mb-3">Route Progress</h4>
          <div className="space-y-3">
            {route.map((point, index) => (
              <div key={point.id} className="flex items-start gap-3">
                <div className="relative">
                  {point.status === 'passed' && (
                    <CheckCircle className="size-5 text-green-600" />
                  )}
                  {point.status === 'current' && (
                    <div className="w-5 h-5 rounded-full bg-blue-600 animate-pulse" />
                  )}
                  {(point.status === 'upcoming' || point.status === 'destination') && (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                  )}
                  {index < route.length - 1 && (
                    <div className={`absolute left-1/2 -translate-x-1/2 top-5 w-0.5 h-8 ${
                      point.status === 'passed' ? 'bg-green-600' : 'bg-slate-200'
                    }`} />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <p className={`text-sm ${point.status === 'current' ? 'text-blue-600' : 'text-slate-900'}`}>
                    {point.name}
                  </p>
                  <p className="text-xs text-slate-600">{point.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Control Actions */}
        <Card className="p-4">
          <h4 className="text-slate-900 mb-3">Override Controls</h4>
          <div className="space-y-2">
            <Button variant="destructive" className="w-full">
              <Ban className="size-4 mr-2" />
              Cancel Preemption
            </Button>
            <Button variant="outline" className="w-full">
              <Radio className="size-4 mr-2" />
              Extend Green Time
            </Button>
            <p className="text-xs text-slate-500 text-center mt-3">
              Manual overrides are logged and require authorization
            </p>
          </div>
        </Card>

        {/* Notes */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex gap-2">
            <div className="text-blue-600">ℹ️</div>
            <div>
              <p className="text-sm text-blue-900 mb-1">System Notes</p>
              <p className="text-xs text-blue-800">
                Vehicle is operating normally. All preemptions are functioning as expected. No conflicts detected.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}