import React from 'react';
import { RefreshCw, Bell, ShieldCheck, AlertTriangle, Globe } from 'lucide-react';
import { BusinessAccount, AutomationSettings } from '../types';

interface HeaderProps {
  currentTab: string;
  account: BusinessAccount | null;
  settings: AutomationSettings | null;
  onSync: () => void;
  syncing: boolean;
  onToggleEmergencyStop: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  account,
  settings,
  onSync,
  syncing,
  onToggleEmergencyStop
}) => {
  const getTabTitle = (tab: string) => {
    switch (tab) {
      case 'dashboard': return 'Main Dashboard Overview';
      case 'reviews': return 'Google Review Management';
      case 'google': return 'Google Business Profile Connection';
      case 'automation': return 'Automation & AI Reply Settings';
      case 'templates': return 'Intelligent Reply Templates';
      case 'notifications': return 'Notifications Center';
      case 'logs': return 'Activity Audit Logs';
      case 'setup': return 'SQL Schema & Deployment Guides';
      default: return 'Dashboard';
    }
  };

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 px-8 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-4">
        <h1 className="text-white font-bold text-base tracking-tight">{getTabTitle(currentTab)}</h1>
        <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-slate-800 text-xs text-slate-400">
          <Globe className="w-3.5 h-3.5 text-amber-400" />
          <span>Golden Peacock Guest Inn, New Digha</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Emergency Stop Switch Indicator */}
        <button
          onClick={onToggleEmergencyStop}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
            settings?.emergency_stop
              ? 'bg-red-500/20 border border-red-500/50 text-red-400 animate-pulse'
              : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
          }`}
          title="Click to toggle Global Emergency Stop"
        >
          {settings?.emergency_stop ? (
            <>
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>EMERGENCY STOP ACTIVE</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>System Operational</span>
            </>
          )}
        </button>

        {/* Manual Sync Now Button */}
        <button
          onClick={onSync}
          disabled={syncing || settings?.emergency_stop}
          className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-semibold text-xs rounded-xl shadow-md shadow-amber-500/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
          <span>{syncing ? 'Syncing...' : 'Sync Now'}</span>
        </button>
      </div>
    </header>
  );
};
