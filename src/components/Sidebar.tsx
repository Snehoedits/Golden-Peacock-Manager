import React from 'react';
import {
  LayoutDashboard,
  MessageSquare,
  Globe,
  Bot,
  Sliders,
  FileText,
  Bell,
  Activity,
  Code,
  LogOut,
  Hotel
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onLogout: () => void;
  unreadNotificationsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  setCurrentTab,
  onLogout,
  unreadNotificationsCount
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Main Dashboard', icon: LayoutDashboard },
    { id: 'reviews', label: 'Review Management', icon: MessageSquare },
    { id: 'google', label: 'Google Business Profile', icon: Globe },
    { id: 'automation', label: 'Automation Settings', icon: Bot },
    { id: 'templates', label: 'AI Reply Templates', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotificationsCount },
    { id: 'logs', label: 'Activity Logs', icon: Activity },
    { id: 'setup', label: 'SQL & Deployment Guides', icon: Code },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-amber-500/20">
          <Hotel className="w-5 h-5" />
        </div>
        <div className="overflow-hidden">
          <h2 className="text-white font-bold text-sm tracking-tight truncate">Golden Peacock</h2>
          <p className="text-amber-400 text-[10px] font-semibold tracking-wider uppercase truncate">Review Manager</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-lg shadow-amber-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge ? (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-slate-950 text-amber-400' : 'bg-amber-500/20 text-amber-400'}`}>
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-950/40 rounded-xl p-3 mb-3 border border-slate-800/60">
          <div className="text-[11px] font-semibold text-slate-300">Golden Peacock Guest Inn</div>
          <div className="text-[10px] text-slate-500 truncate">New Digha, West Bengal</div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Secure Logout</span>
        </button>
      </div>
    </aside>
  );
};
