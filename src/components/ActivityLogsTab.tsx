import React, { useState } from 'react';
import { Activity, Search, Shield, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { ActivityLog } from '../types';

interface ActivityLogsTabProps {
  logs: ActivityLog[];
}

export const ActivityLogsTab: React.FC<ActivityLogsTabProps> = ({ logs }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = logs.filter(l =>
    l.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.event_type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-bold text-base">Activity Audit Logs</h3>
            <p className="text-slate-400 text-xs mt-0.5">Comprehensive tracking of review synchronizations, AI replies, publishing attempts, and settings updates.</p>
          </div>
        </div>

        <div className="relative w-full sm:w-64">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search logs..."
            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[11px] font-semibold uppercase tracking-wider bg-slate-950/60">
                <th className="py-3.5 px-6">Event Type</th>
                <th className="py-3.5 px-6">Description</th>
                <th className="py-3.5 px-6">Severity</th>
                <th className="py-3.5 px-6 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-500">
                    No activity logs found matching your search.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-4 px-6 font-mono font-semibold text-amber-400">
                      {log.event_type}
                    </td>
                    <td className="py-4 px-6 text-slate-200">
                      {log.description}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-semibold text-[10px] uppercase ${
                        log.severity === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                        log.severity === 'warning' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                        log.severity === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/30' :
                        'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                      }`}>
                        {log.severity}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right text-slate-400 tabular-nums">
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
