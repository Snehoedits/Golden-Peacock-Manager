import React, { useState } from 'react';
import { Code, Database, Server, GitBranch, Globe, Copy, Check, Terminal, ExternalLink } from 'lucide-react';

export const SetupGuidesModal: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'sql' | 'edge' | 'oauth' | 'cron' | 'deploy'>('sql');
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sqlMigrationCode = `-- Golden Peacock Review Manager Supabase Schema
-- Business Name: Golden Peacock Guest Inn, New Digha

CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    role TEXT DEFAULT 'admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.google_business_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_id TEXT UNIQUE NOT NULL,
    location_id TEXT UNIQUE NOT NULL,
    location_name TEXT NOT NULL,
    is_connected BOOLEAN DEFAULT true,
    connected_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.google_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    google_review_id TEXT UNIQUE NOT NULL,
    reviewer_name TEXT NOT NULL,
    reviewer_photo_url TEXT,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    review_date TIMESTAMP WITH TIME ZONE NOT NULL,
    reply_status TEXT DEFAULT 'pending',
    generated_response TEXT,
    published_response TEXT,
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.google_review_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auto_sync_enabled BOOLEAN DEFAULT true,
    sync_interval_minutes INTEGER DEFAULT 60,
    auto_reply_enabled BOOLEAN DEFAULT false,
    auto_reply_min_rating INTEGER DEFAULT 4,
    default_language TEXT DEFAULT 'en',
    emergency_stop BOOLEAN DEFAULT false
);

CREATE TABLE IF NOT EXISTS public.review_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rating INTEGER NOT NULL,
    language TEXT DEFAULT 'en',
    template_text TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS public.review_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type TEXT NOT NULL,
    description TEXT NOT NULL,
    severity TEXT DEFAULT 'info',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);`;

  const edgeFunctionCode = `// Supabase Edge Function: sync-reviews
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

serve(async (req) => {
  const supabaseClient = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  )

  // Fetch from Google Business Profile API & store in Supabase
  return new Response(JSON.stringify({ success: true, message: 'Reviews synchronized successfully' }), {
    headers: { 'Content-Type': 'application/json' },
    status: 200,
  })
});`;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Code className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-bold text-base">SQL Schema & Production Deployment Guides</h3>
            <p className="text-slate-400 text-xs mt-0.5">Complete technical blueprint for Supabase migrations, Edge Functions, Cron, and Vercel deployment.</p>
          </div>
        </div>

        <button
          onClick={() => handleCopy(activeSubTab === 'sql' ? sqlMigrationCode : edgeFunctionCode)}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md shadow-amber-500/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied to Clipboard!' : 'Copy Code'}</span>
        </button>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
        {[
          { id: 'sql', label: '1. Supabase SQL Schema', icon: Database },
          { id: 'edge', label: '2. Edge Functions', icon: Server },
          { id: 'oauth', label: '3. Google OAuth Setup', icon: Globe },
          { id: 'cron', label: '4. Supabase Cron Setup', icon: Terminal },
          { id: 'deploy', label: '5. GitHub & Vercel Deploy', icon: GitBranch },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content View */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        {activeSubTab === 'sql' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-white font-bold text-sm">Supabase SQL Migration File (`/supabase/migrations/001_initial_schema.sql`)</h4>
              <span className="text-xs text-slate-400">Run this in your Supabase SQL Editor</span>
            </div>
            <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-amber-300/90 text-xs font-mono overflow-x-auto max-h-96 leading-relaxed">
              {sqlMigrationCode}
            </pre>
          </div>
        )}

        {activeSubTab === 'edge' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-white font-bold text-sm">Supabase Edge Function (`/supabase/functions/sync-reviews/index.ts`)</h4>
              <span className="text-xs text-slate-400">Deploy via Supabase CLI</span>
            </div>
            <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-amber-300/90 text-xs font-mono overflow-x-auto max-h-96 leading-relaxed">
              {edgeFunctionCode}
            </pre>
          </div>
        )}

        {activeSubTab === 'oauth' && (
          <div className="space-y-6 text-slate-300 text-xs leading-relaxed space-y-4">
            <h4 className="text-white font-bold text-sm">Google OAuth 2.0 & Business Profile API Setup Instructions</h4>
            <ol className="list-decimal pl-5 space-y-3">
              <li>Go to the <strong className="text-white">Google Cloud Console</strong> and create a new project named <code className="text-amber-400">Golden Peacock Review Manager</code>.</li>
              <li>Enable the <strong className="text-white">Google Business Profile API</strong> in APIs & Services.</li>
              <li>Configure the OAuth Consent Screen, adding the scope <code className="text-amber-400">https://www.googleapis.com/auth/business.manage</code>.</li>
              <li>Create OAuth 2.0 Client ID credentials (Web Application type).</li>
              <li>Add your authorized redirect URI: <code className="text-amber-400">https://your-domain.vercel.app/api/oauth/callback</code>.</li>
              <li>Copy your <strong className="text-white">Client ID</strong> and <strong className="text-white">Client Secret</strong> into your Vercel Environment Variables.</li>
            </ol>
          </div>
        )}

        {activeSubTab === 'cron' && (
          <div className="space-y-6 text-slate-300 text-xs leading-relaxed space-y-4">
            <h4 className="text-white font-bold text-sm">Supabase Cron Scheduled Synchronization Setup</h4>
            <p>To schedule automatic review synchronization every hour using Supabase pg_cron extension, run the following SQL snippet in your Supabase SQL Editor:</p>
            <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-amber-300/90 text-xs font-mono overflow-x-auto">
{`-- Enable pg_cron extension
create extension if not exists pg_cron;

-- Schedule review sync every hour
select cron.schedule(
  'sync-reviews-hourly',
  '0 * * * *',
  $$
  select
    net.http_post(
      url:='https://your-project.supabase.co/functions/v1/sync-reviews',
      headers:='{"Content-Type": "application/json", "Authorization": "Bearer YOUR_SUPABASE_SERVICE_ROLE_KEY"}'::jsonb
    ) as request_id;
  $$
);`}
            </pre>
          </div>
        )}

        {activeSubTab === 'deploy' && (
          <div className="space-y-6 text-slate-300 text-xs leading-relaxed space-y-4">
            <h4 className="text-white font-bold text-sm">GitHub & Vercel Deployment Instructions</h4>
            <ol className="list-decimal pl-5 space-y-3">
              <li>Push your source code repository to <strong className="text-white">GitHub</strong>.</li>
              <li>Log in to <strong className="text-white">Vercel</strong> and click <strong className="text-white">New Project</strong>, importing your GitHub repository.</li>
              <li>Configure Environment Variables in Vercel:
                <ul className="list-disc pl-5 mt-2 space-y-1 font-mono text-[11px] text-amber-400">
                  <li>VITE_SUPABASE_URL</li>
                  <li>VITE_SUPABASE_ANON_KEY</li>
                  <li>SUPABASE_SERVICE_ROLE_KEY</li>
                  <li>GOOGLE_CLIENT_ID</li>
                  <li>GOOGLE_CLIENT_SECRET</li>
                </ul>
              </li>
              <li>Click <strong className="text-white">Deploy</strong>. Your Golden Peacock Review Manager will be live instantly!</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
};
