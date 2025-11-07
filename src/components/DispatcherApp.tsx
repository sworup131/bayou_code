import { useState } from 'react';
import { DispatcherDashboard } from './DispatcherDashboard';
import { DispatcherVehicleDetails } from './DispatcherVehicleDetails';
import { DispatcherLogs } from './DispatcherLogs';
import { Button } from './ui/button';
import { LayoutDashboard, FileText, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function DispatcherApp() {
  const [activeView, setActiveView] = useState<'dashboard' | 'logs'>('dashboard');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-[calc(100vh-88px)] bg-slate-50">
      {/* Sidebar */}
      <AnimatePresence>
        {(sidebarOpen || window.innerWidth >= 768) && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed md:relative z-20 w-70 bg-white border-r border-slate-200 h-full"
          >
            <div className="p-4 border-b border-slate-200 flex items-center justify-between md:justify-start">
              <h2 className="text-slate-900">Control Center</h2>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="size-5" />
              </Button>
            </div>
            
            <nav className="p-3 space-y-2">
              <Button
                variant={activeView === 'dashboard' ? 'default' : 'ghost'}
                className="w-full justify-start"
                onClick={() => {
                  setActiveView('dashboard');
                  setSidebarOpen(false);
                }}
              >
                <LayoutDashboard className="size-5 mr-3" />
                Dashboard
              </Button>
              <Button
                variant={activeView === 'logs' ? 'default' : 'ghost'}
                className="w-full justify-start"
                onClick={() => {
                  setActiveView('logs');
                  setSidebarOpen(false);
                }}
              >
                <FileText className="size-5 mr-3" />
                Logs & Reports
              </Button>
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200">
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-600 mb-1">System Status</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-sm text-slate-900">All Systems Operational</p>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-10 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-slate-200 p-4 sticky top-0 z-10">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="size-5" />
          </Button>
        </div>

        {activeView === 'dashboard' ? (
          <DispatcherDashboard
            selectedVehicleId={selectedVehicleId}
            onSelectVehicle={setSelectedVehicleId}
          />
        ) : (
          <DispatcherLogs />
        )}
      </div>

      {/* Vehicle Details Panel (shown when vehicle selected) */}
      <AnimatePresence>
        {selectedVehicleId && (
          <DispatcherVehicleDetails
            vehicleId={selectedVehicleId}
            onClose={() => setSelectedVehicleId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
