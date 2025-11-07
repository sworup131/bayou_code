import { useState } from 'react';
import { VehicleDriverApp } from './components/VehicleDriverApp';
import { DispatcherApp } from './components/DispatcherApp';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Ambulance, Radio } from 'lucide-react';

export interface Intersection {
  id: string;
  name: string;
  coordinates: { lat: number; lng: number };
  status: 'normal' | 'preempted' | 'conflict';
  preemptedUntil?: Date;
  preemptedBy?: string;
}

export interface EmergencyVehicle {
  id: string;
  type: 'ambulance' | 'fire';
  status: 'idle' | 'active' | 'emergency';
  callSign: string;
  currentLocation: { lat: number; lng: number };
  destination: { lat: number; lng: number };
  speed: number;
  eta: number;
  lightsOn: boolean;
  sirenOn: boolean;
  route: string[];
}

export default function App() {
  const [userType, setUserType] = useState<'driver' | 'dispatcher'>('driver');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* App Type Selector */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 p-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-lg">
                <Ambulance className="size-6 text-red-600" />
              </div>
              <div>
                <h1 className="text-white">Emergency Vehicle Preemption System</h1>
                <p className="text-sm text-red-50">Real-time Traffic Signal Control</p>
              </div>
            </div>
            
            <Tabs value={userType} onValueChange={(v) => setUserType(v as 'driver' | 'dispatcher')} className="bg-white/10 rounded-lg p-1">
              <TabsList className="bg-transparent">
                <TabsTrigger 
                  value="driver" 
                  className="data-[state=active]:bg-white data-[state=active]:text-red-600 text-white"
                >
                  <Ambulance className="size-4 mr-2" />
                  Vehicle Driver
                </TabsTrigger>
                <TabsTrigger 
                  value="dispatcher"
                  className="data-[state=active]:bg-white data-[state=active]:text-red-600 text-white"
                >
                  <Radio className="size-4 mr-2" />
                  Dispatcher
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {userType === 'driver' ? <VehicleDriverApp /> : <DispatcherApp />}
    </div>
  );
}
