import React, { useState } from 'react';
import { Bot, Save, AlertTriangle, CheckCircle2, Sliders, Globe, Bell } from 'lucide-react';
import { AutomationSettings } from '../types';

interface AutomationTabProps {
  settings: AutomationSettings | null;
  onUpdateSettings: (newSettings: AutomationSettings) => void;
}

export const AutomationTab: React.FC<AutomationTabProps> = ({
  settings,
  onUpdateSettings
}) => {
  const [formData, setFormData] = useState<AutomationSettings>(
    settings || {
      auto_sync_enabled: true,
      sync_interval_minutes: 60,
      auto_reply_enabled: false,
      auto_reply_min_rating: 4,
      default_language: 'en',
      telegram_notifications_enabled: false,
      telegram_bot_token: '',
      telegram_chat_id: '',
      emergency_stop: false
    }
  );
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-bold text-base">Automation & AI Settings</h3>
            <p className="text-slate-400 text-xs mt-0.5">Configure scheduled review synchronization, auto-reply rules, and emergency kill switches.</p>
          </div>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'Saved Successfully!' : 'Save Settings'}</span>
        </button>
      </div>

      {/* Emergency Stop Switch */}
      <div className={`border rounded-2xl p-6 transition-colors ${formData.emergency_stop ? 'bg-red-500/10 border-red-500/50' : 'bg-slate-900 border-slate-800'}`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${formData.emergency_stop ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-400'}`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Global Emergency Stop</h4>
              <p className="text-slate-400 text-xs mt-0.5">Instantly halts all automated review synchronization and reply publishing across the application.</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={formData.emergency_stop}
              onChange={(e) => setFormData({ ...formData, emergency_stop: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600 border border-slate-800"></div>
          </label>
        </div>
      </div>

      {/* Sync Settings */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <h4 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2">
          <Sliders className="w-4 h-4 text-amber-400" />
          <span>Review Synchronization (Supabase Cron)</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center justify-between bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <div>
              <div className="text-white font-semibold text-xs">Enable Automatic Sync</div>
              <div className="text-slate-400 text-[11px] mt-0.5">Fetch new reviews automatically</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.auto_sync_enabled}
                onChange={(e) => setFormData({ ...formData, auto_sync_enabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500 border border-slate-800"></div>
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Sync Interval (Minutes)
            </label>
            <select
              value={formData.sync_interval_minutes}
              onChange={(e) => setFormData({ ...formData, sync_interval_minutes: Number(e.target.value) })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-amber-500"
            >
              <option value={15}>Every 15 Minutes</option>
              <option value={30}>Every 30 Minutes</option>
              <option value={60}>Every 1 Hour (Recommended)</option>
              <option value={360}>Every 6 Hours</option>
            </select>
          </div>
        </div>
      </div>

      {/* Auto Reply Settings */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <h4 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2">
          <Bot className="w-4 h-4 text-amber-400" />
          <span>Automatic Google Reply Publishing</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center justify-between bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <div>
              <div className="text-white font-semibold text-xs">Enable Auto Reply</div>
              <div className="text-slate-400 text-[11px] mt-0.5">Publish matching replies automatically</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.auto_reply_enabled}
                onChange={(e) => setFormData({ ...formData, auto_reply_enabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500 border border-slate-800"></div>
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Minimum Rating for Auto Reply
            </label>
            <select
              value={formData.auto_reply_min_rating}
              onChange={(e) => setFormData({ ...formData, auto_reply_min_rating: Number(e.target.value) })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-amber-500"
            >
              <option value={5}>5 Stars Only (Safest)</option>
              <option value={4}>4 Stars and Above</option>
              <option value={3}>3 Stars and Above</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Default Reply Language
            </label>
            <select
              value={formData.default_language}
              onChange={(e) => setFormData({ ...formData, default_language: e.target.value as 'en' | 'bn' })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-amber-500"
            >
              <option value="en">English (Default)</option>
              <option value="bn">বাংলা (Bengali)</option>
            </select>
          </div>
        </div>
      </div>
    </form>
  );
};
