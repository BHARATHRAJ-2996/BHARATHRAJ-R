import React, { useEffect } from 'react';
import { Volume2, Hand, Activity } from 'lucide-react';
import { SignSpeakResponse } from '../types';

interface ResultCardProps {
  data: SignSpeakResponse;
  onSpeak: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ data, onSpeak }) => {
  
  // Auto-speak on mount
  useEffect(() => {
    onSpeak();
  }, [data, onSpeak]);

  return (
    <div className="w-full bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl animate-fade-in-up">
      <div className="flex flex-col gap-6">
        
        {/* Header / Gesture Label */}
        <div className="flex items-center gap-3 pb-4 border-b border-slate-700">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <Hand className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Detected Gesture</p>
            <h2 className="text-2xl font-bold text-white capitalize">{data.gesture}</h2>
          </div>
        </div>

        {/* Meaning */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-slate-400 mb-1">
            <Activity className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Meaning</span>
          </div>
          <p className="text-lg text-slate-200 leading-relaxed">
            {data.meaning}
          </p>
        </div>

        {/* Spoken Text (Hero Section) */}
        <div className="mt-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl p-6 shadow-lg transform transition-all hover:scale-[1.02]">
          <div className="flex justify-between items-start gap-4">
            <div>
              <p className="text-xs text-cyan-100 font-medium uppercase tracking-wider mb-2 opacity-80">Speaking</p>
              <p className="text-2xl md:text-3xl font-bold text-white leading-tight">
                "{data.speak_text}"
              </p>
            </div>
            <button 
              onClick={onSpeak}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-sm flex-shrink-0"
              aria-label="Repeat speech"
            >
              <Volume2 className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
