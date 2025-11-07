import { useState, useEffect } from 'react';
import { VehicleHomeScreen } from './VehicleHomeScreen';
import { VehicleRouteMap } from './VehicleRouteMap';
import { VehiclePreemptionStatus } from './VehiclePreemptionStatus';
import { VehicleAlerts } from './VehicleAlerts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Home, Map, Radio, Bell } from 'lucide-react';

export interface Alert {
  id: string;
  type: 'warning' | 'info' | 'error';
  message: string;
  timestamp: Date;
}

export function VehicleDriverApp() {
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [lightsOn, setLightsOn] = useState(false);
  const [sirenOn, setSirenOn] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [eta, setEta] = useState(8);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [activeTab, setActiveTab] = useState('home');

  // Simulate real-time speed updates when emergency is active
  useEffect(() => {
    if (emergencyActive) {
      const interval = setInterval(() => {
        setSpeed(prev => {
          const newSpeed = prev + (Math.random() - 0.5) * 10;
          return Math.max(20, Math.min(65, newSpeed));
        });
        setEta(prev => Math.max(1, prev - 0.1));
      }, 2000);
      return () => clearInterval(interval);
    } else {
      setSpeed(0);
    }
  }, [emergencyActive]);

  // Add random alerts when emergency is active
  useEffect(() => {
    if (emergencyActive) {
      const timeout = setTimeout(() => {
        const alertMessages = [
          'Intersection Main St & 5th Ave preempted',
          'Green wave established on Route 66',
          'Approaching preempted intersection in 0.5 miles',
        ];
        const randomMessage = alertMessages[Math.floor(Math.random() * alertMessages.length)];
        addAlert('info', randomMessage);
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [emergencyActive, alerts.length]);

  const handleStartEmergency = () => {
    setEmergencyActive(true);
    setLightsOn(true);
    setSirenOn(true);
    setSpeed(35);
    setEta(8);
    setActiveTab('map');
    addAlert('info', 'Emergency mode activated - Route preemption initiated');
  };

  const handleStopEmergency = () => {
    setEmergencyActive(false);
    setLightsOn(false);
    setSirenOn(false);
    setSpeed(0);
    setEta(0);
    addAlert('info', 'Emergency mode deactivated');
  };

  const addAlert = (type: Alert['type'], message: string) => {
    const newAlert: Alert = {
      id: Date.now().toString(),
      type,
      message,
      timestamp: new Date(),
    };
    setAlerts(prev => [newAlert, ...prev].slice(0, 10));
  };

  return (
    <div className="min-h-[calc(100vh-88px)]">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
        <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
          <TabsList className="container mx-auto h-auto p-2 bg-transparent">
            <TabsTrigger 
              value="home" 
              className="flex-1 sm:flex-none data-[state=active]:bg-red-50 data-[state=active]:text-red-600"
            >
              <Home className="size-5 sm:mr-2" />
              <span className="hidden sm:inline">Home</span>
            </TabsTrigger>
            <TabsTrigger 
              value="map"
              className="flex-1 sm:flex-none data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600"
            >
              <Map className="size-5 sm:mr-2" />
              <span className="hidden sm:inline">Route Map</span>
            </TabsTrigger>
            <TabsTrigger 
              value="preemption"
              className="flex-1 sm:flex-none data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600"
            >
              <Radio className="size-5 sm:mr-2" />
              <span className="hidden sm:inline">Status</span>
            </TabsTrigger>
            <TabsTrigger 
              value="alerts"
              className="flex-1 sm:flex-none data-[state=active]:bg-purple-50 data-[state=active]:text-purple-600 relative"
            >
              <Bell className="size-5 sm:mr-2" />
              <span className="hidden sm:inline">Alerts</span>
              {alerts.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {alerts.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="home" className="m-0">
          <VehicleHomeScreen
            emergencyActive={emergencyActive}
            lightsOn={lightsOn}
            sirenOn={sirenOn}
            speed={speed}
            eta={eta}
            onStartEmergency={handleStartEmergency}
            onStopEmergency={handleStopEmergency}
            onToggleLights={() => setLightsOn(!lightsOn)}
            onToggleSiren={() => setSirenOn(!sirenOn)}
          />
        </TabsContent>

        <TabsContent value="map" className="m-0">
          <VehicleRouteMap
            emergencyActive={emergencyActive}
            speed={speed}
            eta={eta}
          />
        </TabsContent>

        <TabsContent value="preemption" className="m-0">
          <VehiclePreemptionStatus emergencyActive={emergencyActive} />
        </TabsContent>

        <TabsContent value="alerts" className="m-0">
          <VehicleAlerts alerts={alerts} onClearAlert={(id) => setAlerts(alerts.filter(a => a.id !== id))} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
