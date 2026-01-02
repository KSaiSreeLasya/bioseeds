
import React, { useState } from 'react';
import { getHealthConsultation } from '../services/geminiService';
import { HealthConsultationResponse } from '../types';

const HealthConcierge: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HealthConsultationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await getHealthConsultation(query);
      setResult(data);
    } catch (err) {
      setError("Our health data servers are temporarily unavailable. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl serif text-[#11231D] mb-6">Interactive Health Concierge</h2>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto">
          Ask our AI-powered scientist about microbiome health, gut-brain connection, or how BioSeed fits into your routine.
        </p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl border border-stone-100">
        <form onSubmit={handleSubmit} className="relative mb-12">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., How does gut health affect my skin?"
            className="w-full bg-stone-50 border border-stone-200 rounded-full px-8 py-5 text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-stone-400"
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bg-[#11231D] text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-900 transition-all disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Ask AI'}
          </button>
        </form>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 rounded-xl mb-8 flex items-center gap-3">
            <span className="text-xl">⚠️</span> {error}
          </div>
        )}

        {result && !loading && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-8">
              <div className="bg-emerald-50/50 p-6 rounded-2xl">
                <h4 className="text-emerald-900 font-bold uppercase tracking-widest text-xs mb-3">AI Synthesis</h4>
                <p className="text-stone-800 text-lg leading-relaxed">{result.summary}</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-emerald-900 font-bold uppercase tracking-widest text-xs mb-4">Recommendations</h4>
                  <ul className="space-y-3">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-3 text-stone-700">
                        <span className="text-emerald-600 font-bold">•</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-emerald-900 font-bold uppercase tracking-widest text-xs mb-4">Scientific Context</h4>
                  <p className="text-stone-600 leading-relaxed italic border-l-2 border-stone-200 pl-4">
                    {result.scientificContext}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {!result && !loading && !error && (
          <div className="flex flex-wrap gap-3 justify-center">
            {['Bloating', 'Energy Levels', 'Skin Health', 'Post-Antibiotics'].map((tag) => (
              <button 
                key={tag}
                onClick={() => setQuery(`How can BioSeed help with ${tag.toLowerCase()}?`)}
                className="px-4 py-2 rounded-full border border-stone-200 text-stone-500 hover:border-emerald-500 hover:text-emerald-700 hover:bg-emerald-50 transition-all text-sm"
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthConcierge;
