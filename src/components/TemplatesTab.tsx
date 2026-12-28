import React, { useState, useEffect } from 'react';
import { FileText, Star, Save, CheckCircle2, Globe } from 'lucide-react';
import { ReviewTemplate } from '../types';

interface TemplatesTabProps {
  templates: ReviewTemplate[];
  onSaveTemplate: (template: ReviewTemplate) => void;
}

export const TemplatesTab: React.FC<TemplatesTabProps> = ({ templates, onSaveTemplate }) => {
  const [selectedRating, setSelectedRating] = useState<number>(5);
  const [selectedLang, setSelectedLang] = useState<'en' | 'bn'>('en');
  const [text, setText] = useState<string>('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const found = templates.find(t => t.rating === selectedRating && t.language === selectedLang);
    setText(found ? found.template_text : '');
  }, [selectedRating, selectedLang, templates]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const found = templates.find(t => t.rating === selectedRating && t.language === selectedLang);
    onSaveTemplate({
      id: found ? found.id : `t-${selectedRating}-${selectedLang}`,
      rating: selectedRating,
      language: selectedLang,
      template_text: text
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-bold text-base">Intelligent Reply Templates</h3>
            <p className="text-slate-400 text-xs mt-0.5">Customize deterministic response templates for Golden Peacock Guest Inn across star ratings and languages.</p>
          </div>
        </div>
      </div>

      {/* Editor Form */}
      <form onSubmit={handleSave} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Rating Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Select Star Rating Strategy
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  type="button"
                  key={rating}
                  onClick={() => setSelectedRating(rating)}
                  className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    selectedRating === rating
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <span>{rating}</span>
                  <Star className="w-3 h-3 fill-current" />
                </button>
              ))}
            </div>
          </div>

          {/* Language Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Select Reply Language
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'en', label: 'English' },
                { id: 'bn', label: 'বাংলা (Bengali)' }
              ].map((lang) => (
                <button
                  type="button"
                  key={lang.id}
                  onClick={() => setSelectedLang(lang.id as 'en' | 'bn')}
                  className={`py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    selectedLang === lang.id
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Template Text Area */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Template Content (<code className="text-amber-400">{`{reviewer_name}`}</code> is dynamically replaced)
            </label>
            <span className="text-[11px] text-slate-500">Golden Peacock Guest Inn</span>
          </div>
          <textarea
            rows={5}
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-white text-xs leading-relaxed focus:outline-none focus:border-amber-500"
            placeholder="Enter template response text..."
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2 cursor-pointer"
          >
            {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{saved ? 'Template Saved!' : 'Save Template'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
