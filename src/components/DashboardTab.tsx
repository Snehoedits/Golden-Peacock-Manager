import React from 'react';
import {
  Star,
  MessageSquare,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  Award,
  ArrowUpRight,
  Globe
} from 'lucide-react';
import { Review, BusinessAccount, AutomationSettings } from '../types';

interface DashboardTabProps {
  stats: {
    totalReviews: number;
    avgRating: string;
    fiveStarCount: number;
    repliedCount: number;
    pendingCount: number;
    unrepliedCount: number;
    ratingDistribution: Record<number, number>;
  };
  reviews: Review[];
  account: BusinessAccount | null;
  settings: AutomationSettings | null;
  onNavigateTab: (tab: string) => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  stats,
  reviews,
  account,
  settings,
  onNavigateTab
}) => {
  const recentReviews = reviews.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-amber-500/30 rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,rgba(217,119,6,0.15),transparent_70%)] pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>Official Google Business Profile Automation</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">Golden Peacock Guest Inn</h2>
            <p className="text-slate-300 text-xs mt-1">
              New Digha, West Bengal, India · Website: <a href="https://www.hotelgoldenpeacock.in" target="_blank" rel="noreferrer" className="text-amber-400 hover:underline">hotelgoldenpeacock.in</a>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-2.5 text-right">
              <div className="text-[10px] uppercase font-semibold text-slate-400">Connection Status</div>
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Connected & Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Total Reviews */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Reviews</span>
            <MessageSquare className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{stats.totalReviews}</div>
          <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
            <span className="text-emerald-400 font-semibold">+2 this week</span>
          </div>
        </div>

        {/* Average Rating */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Avg Rating</span>
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums flex items-center gap-1">
            <span>{stats.avgRating}</span>
            <span className="text-xs font-normal text-amber-400">/ 5.0</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Excellent guest feedback</div>
        </div>

        {/* 5-Star Reviews */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">5-Star Reviews</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{stats.fiveStarCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">Highest tier praise</div>
        </div>

        {/* Replied */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Replied</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{stats.repliedCount}</div>
          <div className="text-[11px] text-emerald-400 mt-1">Published successfully</div>
        </div>

        {/* Pending */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Pending Reply</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{stats.pendingCount}</div>
          <div className="text-[11px] text-amber-400 mt-1">Ready for review</div>
        </div>

        {/* Unreplied */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Unreplied</span>
            <AlertCircle className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{stats.unrepliedCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">Action required</div>
        </div>
      </div>

      {/* Middle Section: Rating Breakdown & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rating Breakdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-white font-bold text-sm mb-4">Rating Distribution</h3>
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = stats.ratingDistribution[stars] || 0;
              const percentage = stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0;
              return (
                <div key={stars} className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1 w-12 text-slate-300 font-medium">
                    <span>{stars}</span>
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  </div>
                  <div className="flex-1 bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div
                      className="bg-amber-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <div className="w-10 text-right text-slate-400 tabular-nums">{count}</div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800">
            <div className="text-xs font-semibold text-slate-300 mb-2">Automation Status</div>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex justify-between items-center">
                <span>Auto Sync Interval:</span>
                <span className="text-white font-medium">{settings?.sync_interval_minutes || 60} mins</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Auto Reply:</span>
                <span className={settings?.auto_reply_enabled ? 'text-emerald-400 font-semibold' : 'text-slate-500'}>
                  {settings?.auto_reply_enabled ? 'Enabled (≥ ' + settings.auto_reply_min_rating + '★)' : 'Disabled (Manual Approval)'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Default Language:</span>
                <span className="text-white font-medium">{settings?.default_language === 'bn' ? 'Bengali (বাংলা)' : 'English'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Review Activity */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold text-sm">Recent Review Activity</h3>
            <button
              onClick={() => onNavigateTab('reviews')}
              className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
            >
              <span>View All Reviews</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3 flex-1">
            {recentReviews.map((rev) => (
              <div key={rev.id} className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 flex items-start gap-4">
                <img
                  src={rev.reviewer_photo_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                  alt={rev.reviewer_name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-800 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-white font-semibold text-xs truncate">{rev.reviewer_name}</h4>
                    <div className="flex items-center gap-1 shrink-0">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-300 text-xs mt-1 line-clamp-2 leading-relaxed">{rev.comment}</p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60 text-[11px] text-slate-400">
                    <span>{new Date(rev.review_date).toLocaleDateString()}</span>
                    <span className={`px-2 py-0.5 rounded-md font-semibold text-[10px] uppercase ${
                      rev.reply_status === 'replied' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {rev.reply_status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
