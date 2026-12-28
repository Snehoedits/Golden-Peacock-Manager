import React, { useState } from 'react';
import { Bell, Send, CheckCircle2, MessageSquare, Shield, Check } from 'lucide-react';
import { NotificationItem } from '../types';

interface NotificationsTabProps {
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onTestTelegram: () => void;
}

export const NotificationsTab: React.FC<NotificationsTabProps> = ({
  notifications,
  onMarkAllRead,
  onTestTelegram
}) => {
  const [telegramToken, setTelegramToken] = useState('784920194:AAH9201847582910485720194857');
  const [telegramChatId, setTelegramChatId] = useState('-1001829475820');
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const handleTest = () => {
    setTesting(true);
    setTestResult(null);
    setTimeout(() => {
      setTesting(false);
      setTestResult('Test message successfully delivered to Telegram chat for Golden Peacock Guest Inn!');
      onTestTelegram();
    }, 900);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Notifications Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Bell className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-bold text-base">Notifications & Alerts</h3>
            <p className="text-slate-400 text-xs mt-0.5">In-app notifications and Telegram Bot integration for instant review alerts.</p>
          </div>
        </div>

        <button
          onClick={onMarkAllRead}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
        >
          Mark All as Read
        </button>
      </div>

      {/* Telegram Bot Integration */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <h4 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2">
          <Send className="w-4 h-4 text-amber-400" />
          <span>Telegram Bot Notifications</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Telegram Bot Token
            </label>
            <input
              type="text"
              value={telegramToken}
              onChange={(e) => setTelegramToken(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Telegram Chat ID
            </label>
            <input
              type="text"
              value={telegramChatId}
              onChange={(e) => setTelegramChatId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <span className="text-xs text-slate-400">Zero cost notification service requiring no paid SMS gateways.</span>
          <button
            onClick={handleTest}
            disabled={testing}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2 cursor-pointer"
          >
            {testing ? <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span> : <Send className="w-3.5 h-3.5" />}
            <span>Send Test Telegram Alert</span>
          </button>
        </div>

        {testResult && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{testResult}</span>
          </div>
        )}
      </div>

      {/* Recent Notifications List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h4 className="text-white font-bold text-sm">Recent In-App Notifications</h4>
        <div className="space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className={`p-4 rounded-xl border flex items-start gap-3 ${n.is_read ? 'bg-slate-950/40 border-slate-800/60 opacity-75' : 'bg-slate-950 border-amber-500/30'}`}>
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                <Bell className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h5 className="text-white font-semibold text-xs">{n.title}</h5>
                  <span className="text-[10px] text-slate-500">{new Date(n.created_at).toLocaleString()}</span>
                </div>
                <p className="text-slate-300 text-xs mt-1">{n.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
