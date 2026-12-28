import React, { useState } from 'react';
import { Star, Filter, Send, Edit3, Globe, CheckCircle2, RefreshCw, MessageSquare } from 'lucide-react';
import { Review } from '../types';

interface ReviewsTabProps {
  reviews: Review[];
  onGenerateReply: (reviewId: string, language: 'en' | 'bn') => void;
  onPublishReply: (reviewId: string, replyText: string) => void;
}

export const ReviewsTab: React.FC<ReviewsTabProps> = ({
  reviews,
  onGenerateReply,
  onPublishReply
}) => {
  const [filterRating, setFilterRating] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [editedText, setEditedText] = useState<string>('');
  const [language, setLanguage] = useState<'en' | 'bn'>('en');

  const filteredReviews = reviews.filter((r) => {
    if (filterRating !== 'all' && r.rating !== Number(filterRating)) return false;
    if (filterStatus !== 'all' && r.reply_status !== filterStatus) return false;
    return true;
  });

  const handleStartEdit = (r: Review) => {
    setEditingReviewId(r.id);
    setEditedText(r.generated_response || r.comment);
  };

  const handleSaveAndPublish = (reviewId: string) => {
    onPublishReply(reviewId, editedText);
    setEditingReviewId(null);
  };

  return (
    <div className="space-y-6">
      {/* Filters Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <span className="text-xs font-semibold text-slate-400 mr-2 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-amber-400" />
            <span>Rating:</span>
          </span>
          {['all', '5', '4', '3', '2', '1'].map((star) => (
            <button
              key={star}
              onClick={() => setFilterRating(star)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                filterRating === star
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {star === 'all' ? 'All Stars' : `${star} Star`}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          <span className="text-xs font-semibold text-slate-400 mr-2">Status:</span>
          {['all', 'pending', 'replied'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                filterStatus === status
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
            <MessageSquare className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-white font-bold text-base">No reviews found</h3>
            <p className="text-slate-400 text-xs mt-1">Try adjusting your filter criteria or click "Sync Now" to fetch latest reviews.</p>
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <div key={rev.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.reviewer_photo_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                    alt={rev.reviewer_name}
                    className="w-12 h-12 rounded-full object-cover border border-slate-800"
                  />
                  <div>
                    <h4 className="text-white font-bold text-sm">{rev.reviewer_name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-slate-500 text-xs">·</span>
                      <span className="text-slate-400 text-xs">{new Date(rev.review_date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                    rev.reply_status === 'replied'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                  }`}>
                    {rev.reply_status}
                  </span>
                </div>
              </div>

              {/* Review Comment */}
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 text-slate-200 text-sm leading-relaxed">
                "{rev.comment}"
              </div>

              {/* Generated Response Section */}
              <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">AI Generated Response</span>
                    <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                      <button
                        onClick={() => setLanguage('en')}
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors cursor-pointer ${
                          language === 'en' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        English
                      </button>
                      <button
                        onClick={() => setLanguage('bn')}
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors cursor-pointer ${
                          language === 'bn' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        বাংলা (Bengali)
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => onGenerateReply(rev.id, language)}
                    className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Regenerate</span>
                  </button>
                </div>

                {editingReviewId === rev.id ? (
                  <div className="space-y-3">
                    <textarea
                      rows={3}
                      value={editedText}
                      onChange={(e) => setEditedText(e.target.value)}
                      className="w-full bg-slate-900 border border-amber-500/50 rounded-xl p-3 text-white text-xs focus:outline-none"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setEditingReviewId(null)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleSaveAndPublish(rev.id)}
                        className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Save & Publish to Google</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-slate-300 text-xs italic leading-relaxed">
                      "{rev.published_response || rev.generated_response || 'Click generate to create an intelligent reply.'}"
                    </p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800/80">
                      <div className="text-[11px] text-slate-500">
                        {rev.published_at ? `Published on ${new Date(rev.published_at).toLocaleString()}` : 'Not yet published to Google'}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleStartEdit(rev)}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Reply</span>
                        </button>
                        <button
                          onClick={() => onPublishReply(rev.id, rev.generated_response || '')}
                          disabled={rev.reply_status === 'replied'}
                          className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-amber-500/20"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{rev.reply_status === 'replied' ? 'Published' : 'Publish Reply'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
