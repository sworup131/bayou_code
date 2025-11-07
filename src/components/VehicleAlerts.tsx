import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { AlertTriangle, Info, X, XCircle, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Alert } from './VehicleDriverApp';

interface VehicleAlertsProps {
  alerts: Alert[];
  onClearAlert: (id: string) => void;
}

export function VehicleAlerts({ alerts, onClearAlert }: VehicleAlertsProps) {
  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="size-5 text-orange-600" />;
      case 'error':
        return <XCircle className="size-5 text-red-600" />;
      case 'info':
        return <Info className="size-5 text-blue-600" />;
    }
  };

  const getAlertColor = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return 'border-orange-200 bg-orange-50';
      case 'error':
        return 'border-red-200 bg-red-50';
      case 'info':
        return 'border-blue-200 bg-blue-50';
    }
  };

  const getAlertBadge = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return { variant: 'secondary' as const, text: 'Warning', class: 'bg-orange-600 text-white' };
      case 'error':
        return { variant: 'destructive' as const, text: 'Error', class: '' };
      case 'info':
        return { variant: 'default' as const, text: 'Info', class: 'bg-blue-600' };
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const seconds = Math.floor((Date.now() - timestamp.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-4xl">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Bell className="size-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-slate-900">System Alerts</h2>
              <p className="text-sm text-slate-600">Real-time notifications and warnings</p>
            </div>
          </div>
          <Badge variant="outline">
            {alerts.length} Active
          </Badge>
        </div>

        {alerts.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <Bell className="size-8 text-green-600" />
            </div>
            <h3 className="text-slate-900 mb-2">No Active Alerts</h3>
            <p className="text-slate-600">All systems operating normally</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {alerts.map((alert, index) => {
                const badge = getAlertBadge(alert.type);
                
                return (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: -20, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                    layout
                  >
                    <Card className={`p-4 border-2 ${getAlertColor(alert.type)}`}>
                      <div className="flex items-start gap-4">
                        <div className="mt-0.5">
                          {getAlertIcon(alert.type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <p className="text-slate-900">{alert.message}</p>
                            <Badge variant={badge.variant} className={badge.class}>
                              {badge.text}
                            </Badge>
                          </div>
                          <p className="text-xs text-slate-600">{getTimeAgo(alert.timestamp)}</p>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onClearAlert(alert.id)}
                          className="shrink-0 text-slate-400 hover:text-slate-700"
                        >
                          <X className="size-4" />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Alert Types Legend */}
        <div className="mt-6 pt-6 border-t border-slate-200">
          <p className="text-sm text-slate-700 mb-3">Alert Types</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
              <Info className="size-4 text-blue-600" />
              <div>
                <p className="text-xs text-blue-900">Info</p>
                <p className="text-xs text-blue-700">General system information</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 bg-orange-50 rounded-lg border border-orange-200">
              <AlertTriangle className="size-4 text-orange-600" />
              <div>
                <p className="text-xs text-orange-900">Warning</p>
                <p className="text-xs text-orange-700">Caution advised</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg border border-red-200">
              <XCircle className="size-4 text-red-600" />
              <div>
                <p className="text-xs text-red-900">Error</p>
                <p className="text-xs text-red-700">Immediate attention required</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
