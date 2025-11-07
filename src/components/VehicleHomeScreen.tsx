import { Card } from './ui/card';
import { Button } from './ui/button';
import { Power, Lightbulb, Volume2, VolumeX, Gauge, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface VehicleHomeScreenProps {
  emergencyActive: boolean;
  lightsOn: boolean;
  sirenOn: boolean;
  speed: number;
  eta: number;
  onStartEmergency: () => void;
  onStopEmergency: () => void;
  onToggleLights: () => void;
  onToggleSiren: () => void;
}

export function VehicleHomeScreen({
  emergencyActive,
  lightsOn,
  sirenOn,
  speed,
  eta,
  onStartEmergency,
  onStopEmergency,
  onToggleLights,
  onToggleSiren,
}: VehicleHomeScreenProps) {
  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-4xl">
      <div className="space-y-6">
        {/* Emergency Control */}
        <Card className="p-8">
          <div className="text-center space-y-6">
            <div>
              <h2 className="text-slate-900 mb-2">Emergency Control</h2>
              <p className="text-slate-600">
                {emergencyActive ? 'Emergency mode active - Preemption in progress' : 'Press button to activate emergency response'}
              </p>
            </div>

            <motion.div
              whileTap={{ scale: emergencyActive ? 1 : 0.95 }}
              className="flex justify-center"
            >
              <Button
                onClick={emergencyActive ? onStopEmergency : onStartEmergency}
                className={`h-48 w-48 rounded-full text-white shadow-2xl ${
                  emergencyActive
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-gradient-to-br from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600'
                }`}
              >
                <div className="flex flex-col items-center gap-3">
                  {emergencyActive ? (
                    <>
                      <Power className="size-16" />
                      <div>
                        <div className="text-xl">Stop</div>
                        <div className="text-xl">Emergency</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="size-16" />
                      <div>
                        <div className="text-xl">Start</div>
                        <div className="text-xl">Emergency</div>
                      </div>
                    </>
                  )}
                </div>
              </Button>
            </motion.div>

            {emergencyActive && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex justify-center gap-4"
              >
                <Button
                  onClick={onToggleLights}
                  size="lg"
                  variant={lightsOn ? 'default' : 'outline'}
                  className={lightsOn ? 'bg-blue-600 hover:bg-blue-700' : ''}
                >
                  <Lightbulb className={`size-5 mr-2 ${lightsOn ? 'animate-pulse' : ''}`} />
                  Lights {lightsOn ? 'ON' : 'OFF'}
                </Button>
                <Button
                  onClick={onToggleSiren}
                  size="lg"
                  variant={sirenOn ? 'default' : 'outline'}
                  className={sirenOn ? 'bg-orange-600 hover:bg-orange-700' : ''}
                >
                  {sirenOn ? <Volume2 className="size-5 mr-2 animate-pulse" /> : <VolumeX className="size-5 mr-2" />}
                  Siren {sirenOn ? 'ON' : 'OFF'}
                </Button>
              </motion.div>
            )}
          </div>
        </Card>

        {/* Vehicle Status */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-xl ${emergencyActive ? 'bg-blue-100' : 'bg-slate-100'}`}>
                <Gauge className={`size-8 ${emergencyActive ? 'text-blue-600' : 'text-slate-400'}`} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-600 mb-1">Current Speed</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-slate-900">{Math.round(speed)}</span>
                  <span className="text-sm text-slate-600">mph</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-xl ${emergencyActive ? 'bg-orange-100' : 'bg-slate-100'}`}>
                <Clock className={`size-8 ${emergencyActive ? 'text-orange-600' : 'text-slate-400'}`} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-600 mb-1">Estimated Time of Arrival</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-slate-900">{Math.round(eta)}</span>
                  <span className="text-sm text-slate-600">minutes</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Status Indicators */}
        <Card className="p-6">
          <h3 className="text-slate-900 mb-4">Vehicle Status</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className={`w-4 h-4 rounded-full mx-auto mb-2 ${emergencyActive ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`} />
              <p className="text-sm text-slate-700">Engine</p>
              <p className="text-xs text-slate-500">{emergencyActive ? 'Running' : 'Idle'}</p>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className={`w-4 h-4 rounded-full mx-auto mb-2 ${lightsOn ? 'bg-blue-500 animate-pulse' : 'bg-slate-300'}`} />
              <p className="text-sm text-slate-700">Lights</p>
              <p className="text-xs text-slate-500">{lightsOn ? 'Active' : 'Off'}</p>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className={`w-4 h-4 rounded-full mx-auto mb-2 ${sirenOn ? 'bg-orange-500 animate-pulse' : 'bg-slate-300'}`} />
              <p className="text-sm text-slate-700">Siren</p>
              <p className="text-xs text-slate-500">{sirenOn ? 'Active' : 'Off'}</p>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className={`w-4 h-4 rounded-full mx-auto mb-2 ${emergencyActive ? 'bg-red-500 animate-pulse' : 'bg-slate-300'}`} />
              <p className="text-sm text-slate-700">Preemption</p>
              <p className="text-xs text-slate-500">{emergencyActive ? 'Active' : 'Standby'}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
