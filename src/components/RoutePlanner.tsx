import { useState } from 'react';
import { RouteInfo } from '../App';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Navigation, MapPin, Clock, TrendingUp, Search } from 'lucide-react';

interface RoutePlannerProps {
  routes: RouteInfo[];
}

export function RoutePlanner({ routes }: RoutePlannerProps) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');

  const getStatusColor = (status: RouteInfo['status']) => {
    switch (status) {
      case 'clear':
        return 'bg-green-500';
      case 'moderate':
        return 'bg-amber-500';
      case 'heavy':
        return 'bg-red-500';
    }
  };

  const getStatusBadge = (status: RouteInfo['status']) => {
    switch (status) {
      case 'clear':
        return 'default';
      case 'moderate':
        return 'secondary';
      case 'heavy':
        return 'destructive';
    }
  };

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <h2 className="text-slate-900 mb-6">Plan Your Route</h2>
        
        <div className="space-y-4 mb-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm text-slate-700">Starting Point</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <Input
                  placeholder="Enter origin"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-slate-700">Destination</label>
              <div className="relative">
                <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <Input
                  placeholder="Enter destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
          
          <Button className="w-full sm:w-auto">
            <Search className="size-4 mr-2" />
            Find Best Route
          </Button>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-slate-900 mb-4">Suggested Routes</h3>
          
          <div className="space-y-3">
            {routes.map((route, index) => (
              <Card key={route.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 text-blue-600 p-3 rounded-lg shrink-0">
                    <Navigation className="size-6" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-slate-900">Route {index + 1}</h4>
                          <Badge variant={getStatusBadge(route.status)} className="capitalize">
                            {route.status} Traffic
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600">
                          {route.from} → {route.to}
                        </p>
                      </div>
                      
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(route.status)}`} />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex items-center gap-2">
                        <Clock className="size-4 text-slate-400" />
                        <div>
                          <p className="text-sm text-slate-900">{route.duration}</p>
                          <p className="text-xs text-slate-500">Duration</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <MapPin className="size-4 text-slate-400" />
                        <div>
                          <p className="text-sm text-slate-900">{route.distance}</p>
                          <p className="text-xs text-slate-500">Distance</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <TrendingUp className="size-4 text-slate-400" />
                        <div>
                          <p className="text-sm text-red-600">{route.trafficDelay}</p>
                          <p className="text-xs text-slate-500">Delay</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-slate-900 mb-4">Route Optimization Tips</h3>
        <div className="space-y-3">
          <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
            <div className="text-blue-600 shrink-0">💡</div>
            <div>
              <p className="text-sm text-slate-900">Avoid Peak Hours</p>
              <p className="text-xs text-slate-600">Traffic is typically lighter between 10 AM - 3 PM and after 7 PM</p>
            </div>
          </div>
          
          <div className="flex gap-3 p-3 bg-green-50 rounded-lg">
            <div className="text-green-600 shrink-0">🚗</div>
            <div>
              <p className="text-sm text-slate-900">Use Alternative Routes</p>
              <p className="text-xs text-slate-600">Side streets can save time during highway congestion</p>
            </div>
          </div>
          
          <div className="flex gap-3 p-3 bg-purple-50 rounded-lg">
            <div className="text-purple-600 shrink-0">📱</div>
            <div>
              <p className="text-sm text-slate-900">Real-Time Updates</p>
              <p className="text-xs text-slate-600">Check traffic conditions before you leave</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
