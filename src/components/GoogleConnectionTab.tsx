import React, { useState } from 'react';
import { Globe, ShieldCheck, CheckCircle2, AlertCircle, Link2, Unlink, RefreshCw, Hotel } from 'lucide-react';
import { BusinessAccount } from '../types';

interface GoogleConnectionTabProps {
  account: BusinessAccount | null;
  onDisconnect: () => void;
  onConnect: () => void;
}

export const GoogleConnectionTab: React.FC<GoogleConnectionTabProps> = ({
  account,
  onDisconnect,
  onConnect
}) => {
  const [loading, setLoading] = useState(false);

  const handleAction = (action: 'connect' | 'disconnect') => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (action === 'connect') onConnect();
      else onDisconnect();
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-bold text-base">Google Business Profile Integration</h3>
            <p className="text-slate-400 text-xs mt-0.5">
              Official OAuth 2.0 connection using <code className="text-amber-400">business.manage</code> scope for Golden Peacock Guest Inn.
            </p>
          </div>
        </div>
      </div>

      {/* Connection Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
              <Hotel className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Golden Peacock Guest Inn</h4>
              <p className="text-slate-400 text-xs">New Digha, West Bengal, India · Website: hotelgoldenpeacock.in</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 ${
              account?.is_connected
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                : 'bg-red-500/10 text-red-400 border border-red-500/30'
            }`}>
              <span className={`w-2 h-2 rounded-full ${account?.is_connected ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`}></span>
              <span>{account?.is_connected ? 'Connected (Approved)' : 'Disconnected'}</span>
            </span>
          </div>
        </div>

        {/* Account Details */}
        {account?.is_connected ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Google Account ID</div>
                <div className="text-white text-xs font-mono mt-1">{account.account_id}</div>
              </div>
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Business Location ID</div>
                <div className="text-white text-xs font-mono mt-1">{account.location_id}</div>
              </div>
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Connected Since</div>
                <div className="text-white text-xs mt-1">{new Date(account.connected_at).toLocaleString()}</div>
              </div>
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">API Status</div>
                <div className="text-emerald-400 text-xs font-semibold mt-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Full Read/Write Access Approved</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <button
                onClick={() => handleAction('disconnect')}
                disabled={loading}
                className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Unlink className="w-4 h-4" />
                <span>Disconnect Google Account</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-center text-amber-400 mx-auto">
              <Link2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Connect Google Business Profile</h4>
              <p className="text-slate-400 text-xs mt-1 max-w-md mx-auto">
                Authorize via Google OAuth 2.0 to enable automatic review synchronization and reply publishing for Golden Peacock Guest Inn.
              </p>
            </div>
            <button
              onClick={() => handleAction('connect')}
              disabled={loading}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/25 transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Link2 className="w-4 h-4" />}
              <span>Connect with Google OAuth 2.0</span>
            </button>
          </div>
        )}
      </div>

      {/* Security Info */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
        <h4 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>Security & Compliance Notice</span>
        </h4>
        <p className="text-slate-400 text-xs leading-relaxed">
          OAuth refresh tokens are securely encrypted using server-side environment variables and stored in Supabase with strict Row Level Security (RLS). No tokens or client secrets are exposed to the browser frontend.
        </p>
      </div>
    </div>
  );
};
