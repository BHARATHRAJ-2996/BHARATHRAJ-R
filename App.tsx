import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, History, Info, AlertCircle, Volume2, BookOpen } from 'lucide-react';
import Camera, { CameraHandle } from './components/Camera';
import ResultCard from './components/ResultCard';
import ProjectInfo from './components/ProjectInfo';
import { analyzeGesture } from './services/geminiService';
import { SignSpeakResponse, AppState, HistoryItem } from './types';

const App: React.FC = () => {
  const cameraRef = useRef<CameraHandle>(null);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [currentResult, setCurrentResult] = useState<SignSpeakResponse | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showProjectInfo, setShowProjectInfo] = useState<boolean>(false);

  const speakText = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop previous
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9; // Slightly slower for clarity
      utterance.pitch = 1.0;
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const handleCapture = async (base64Image: string) => {
    setAppState(AppState.ANALYZING);
    setErrorMessage('');

    try {
      const result = await analyzeGesture(base64Image);
      
      setCurrentResult(result);
      setAppState(AppState.SUCCESS);
      
      // Add to history
      setHistory(prev => [{
        ...result,
        id: crypto.randomUUID(),
        timestamp: Date.now()
      }, ...prev].slice(0, 5)); // Keep last 5

    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
      setErrorMessage("Could not recognize gesture. Please try again with good lighting.");
    }
  };

  const triggerCapture = () => {
    if (appState === AppState.ANALYZING) return;
    cameraRef.current?.capture();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center p-4 md:p-8 font-sans selection:bg-cyan-500/30">
      
      {/* Header */}
      <header className="w-full max-w-4xl flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2.5 rounded-xl shadow-lg shadow-cyan-500/20">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              SignSpeak AI
            </h1>
            <p className="text-xs text-slate-500 font-medium tracking-wide">ULTRA INSTINCT</p>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex gap-2">
           <button 
             onClick={() => setShowProjectInfo(true)}
             className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 transition-colors"
           >
             <BookOpen className="w-3.5 h-3.5" />
             <span className="hidden sm:inline">Project Info</span>
           </button>
           <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-xs text-slate-500">
             <Info className="w-3.5 h-3.5" />
             <span>Gemini Vision</span>
           </div>
        </div>
      </header>

      <main className="w-full max-w-md md:max-w-4xl flex flex-col md:flex-row gap-8 items-start relative z-0">
        
        {/* Left Column: Camera Interaction */}
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <Camera 
            ref={cameraRef} 
            onCapture={handleCapture} 
            isAnalyzing={appState === AppState.ANALYZING}
          />
          
          <button
            onClick={triggerCapture}
            disabled={appState === AppState.ANALYZING}
            className={`
              w-full py-5 rounded-2xl font-bold text-lg uppercase tracking-widest shadow-xl transition-all transform active:scale-[0.98]
              flex items-center justify-center gap-3
              ${appState === AppState.ANALYZING 
                ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-900/50 hover:shadow-cyan-900/70'
              }
            `}
          >
            {appState === AppState.ANALYZING ? (
              'Processing...'
            ) : (
              <>
                <div className="w-3 h-3 rounded-full bg-white animate-pulse" />
                Tap to Speak
              </>
            )}
          </button>
        </div>

        {/* Right Column: Output & History */}
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          
          {appState === AppState.ERROR && (
            <div className="w-full p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-200">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{errorMessage}</p>
            </div>
          )}

          {appState === AppState.SUCCESS && currentResult && (
            <ResultCard 
              data={currentResult} 
              onSpeak={() => speakText(currentResult.speak_text)} 
            />
          )}

          {appState === AppState.IDLE && history.length === 0 && (
            <div className="w-full h-48 md:h-64 rounded-2xl border-2 border-dashed border-slate-800 flex flex-col items-center justify-center text-slate-600 gap-4 p-8 text-center">
              <div className="p-4 bg-slate-800/50 rounded-full">
                <Sparkles className="w-8 h-8 opacity-50" />
              </div>
              <div>
                <p className="font-medium text-slate-400 mb-1">Ready to Interpret</p>
                <p className="text-sm">Position your hand in the camera view and tap the button to translate a gesture.</p>
              </div>
            </div>
          )}

          {/* History List */}
          {history.length > 0 && (
            <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-4 px-2">
                <History className="w-4 h-4 text-slate-400" />
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Recent Activity</h3>
              </div>
              <div className="space-y-2">
                {history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => speakText(item.speak_text)}
                    className="w-full text-left p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 transition-all group"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-slate-200 capitalize">{item.gesture}</span>
                      <Volume2 className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </div>
                    <p className="text-sm text-slate-500 mt-1 truncate pr-4">"{item.speak_text}"</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Project Info Modal */}
      {showProjectInfo && (
        <ProjectInfo onClose={() => setShowProjectInfo(false)} />
      )}
      
      {/* Footer Instructions */}
      <footer className="mt-12 text-center text-slate-600 text-sm max-w-md">
        <p>Ensure good lighting and keep your hand steady within the frame. Common gestures: Help, Water, Pain, Yes, No, Fever.</p>
      </footer>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.4s ease-out forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default App;