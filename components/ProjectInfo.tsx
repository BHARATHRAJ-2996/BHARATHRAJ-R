import React, { useState } from 'react';
import { X, ExternalLink, Code, Users, Target, Zap, Video, Monitor } from 'lucide-react';

interface ProjectInfoProps {
  onClose: () => void;
}

const TABS = [
  { id: 'page1', label: 'Project Title', icon: <Target className="w-4 h-4" /> },
  { id: 'page2', label: 'Problem', icon: <Users className="w-4 h-4" /> },
  { id: 'page3', label: 'Solution', icon: <Zap className="w-4 h-4" /> },
  { id: 'page4', label: 'Tech Stack', icon: <Code className="w-4 h-4" /> },
  { id: 'page5', label: 'Live App', icon: <Monitor className="w-4 h-4" /> },
  { id: 'page6', label: 'Demo Video', icon: <Video className="w-4 h-4" /> },
  { id: 'page7', label: 'Golden Prompt', icon: <Code className="w-4 h-4" /> },
  { id: 'page8', label: 'How to Use', icon: <Target className="w-4 h-4" /> },
  { id: 'page9', label: 'Impact', icon: <Users className="w-4 h-4" /> },
  { id: 'page10', label: 'Future Work', icon: <Zap className="w-4 h-4" /> },
  { id: 'page11', label: 'Contact', icon: <Users className="w-4 h-4" /> },
];

const ProjectInfo: React.FC<ProjectInfoProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('page1');

  const renderContent = () => {
    switch (activeTab) {
      case 'page1':
        return (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">SignSpeak AI</h2>
              <div className="h-1 w-20 bg-cyan-500 rounded-full"></div>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Startup Name</span>
                  <span className="text-xl text-white font-bold">ULTRA INSTINCT</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Team</span>
                  <span className="text-xl text-white">Bharathraj R</span>
                  <span className="text-slate-400">Biomedical Engineering</span>
                  <span className="text-slate-500 text-sm">Karpagam Academy of Higher Education</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'page2':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Problem Statement</h2>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 text-slate-300 leading-relaxed text-lg">
              <p>
                Millions of non-verbal individuals struggle to communicate effectively, especially in critical situations like hospitals, classrooms, and emergencies.
              </p>
              <p className="mt-4">
                Current solutions often rely on slow typing, writing, or expensive hardware, creating a barrier to instant, natural expression.
              </p>
            </div>
          </div>
        );
      case 'page3':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Solution</h2>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
              <p className="text-lg text-slate-300 mb-6">
                SignSpeak AI converts hand gestures → text → speech in real-time.
              </p>
              <ul className="space-y-4">
                {[
                  'Camera-based hand tracking using Gemini Vision',
                  'AI gesture classification for 20+ specific signs',
                  'Instant voice output for two-way communication'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      case 'page4':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Tech Stack</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                <h3 className="text-cyan-400 font-semibold mb-2">Frontend</h3>
                <p className="text-slate-300">React, TypeScript, Tailwind CSS</p>
              </div>
              <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                <h3 className="text-cyan-400 font-semibold mb-2">AI Model</h3>
                <p className="text-slate-300">Google Gemini 2.5 Flash</p>
              </div>
              <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                <h3 className="text-cyan-400 font-semibold mb-2">Deployment</h3>
                <p className="text-slate-300">AI Studio / Web App</p>
              </div>
            </div>
          </div>
        );
      case 'page5':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Live App</h2>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
              <p className="text-slate-400 mb-2">Access the application at:</p>
              <a href="#" className="text-xl text-cyan-400 hover:text-cyan-300 font-mono break-all flex items-center gap-2">
                {window.location.origin} <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        );
      case 'page6':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Demo Video</h2>
            <div className="aspect-video bg-slate-900 rounded-2xl flex items-center justify-center border border-slate-700 text-slate-500">
              <div className="text-center">
                <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Demo Video Placeholder</p>
                <p className="text-sm opacity-60">Upload video to enable playback</p>
              </div>
            </div>
          </div>
        );
      case 'page7':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Golden Prompt</h2>
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 overflow-x-auto">
              <pre className="text-sm text-cyan-300 font-mono leading-relaxed">
{`You are a real-time gesture recognition assistant.
You receive 21-point hand landmarks.
Classify the gesture as A–Z or basic signs.
Output only:
{
  "gesture": "<label>"
}`}
              </pre>
            </div>
          </div>
        );
      case 'page8':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">How to Use</h2>
            <div className="space-y-4">
              {[
                { step: 1, text: "Open the app and grant camera permissions." },
                { step: 2, text: "Position yourself so your hand is clearly visible." },
                { step: 3, text: "Make a gesture (e.g., Thumbs up, Stop, or Hands raised)." },
                { step: 4, text: "Tap 'Tap to Speak' or wait for auto-capture." },
                { step: 5, text: "The app translates the gesture to speech instantly." }
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4 bg-slate-800/30 p-4 rounded-xl">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <p className="text-slate-300 pt-1">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'page9':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Impact</h2>
            <div className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 p-8 rounded-2xl border border-cyan-500/20 text-center">
              <p className="text-xl text-slate-200 font-medium leading-relaxed">
                "Helps non-verbal people communicate easily, anytime, anywhere."
              </p>
              <div className="mt-4 text-sm text-slate-400">Bridging the gap between silence and speech.</div>
            </div>
          </div>
        );
      case 'page10':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Future Work</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['Indian Sign Language', 'Offline Mode', 'Mobile App Version'].map((item, i) => (
                <div key={i} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 text-center hover:border-cyan-500/30 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 mx-auto mb-3"></div>
                  <p className="text-slate-300 font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'page11':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Contact</h2>
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50 text-center space-y-4">
               <div className="inline-block p-4 bg-cyan-500/10 rounded-full mb-2">
                 <Users className="w-8 h-8 text-cyan-400" />
               </div>
               <div>
                  <p className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-1">Founder</p>
                  <p className="text-2xl text-white font-bold">Bharathraj R</p>
               </div>
               <div>
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Institution</p>
                  <p className="text-slate-300">Karpagam Academy of Higher Education</p>
               </div>
               <div>
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Organization</p>
                  <p className="text-slate-300">ULTRA INSTINCT</p>
               </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 w-full max-w-5xl h-[85vh] rounded-3xl border border-slate-700 shadow-2xl flex flex-col md:flex-row overflow-hidden relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors border border-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 bg-slate-950/50 border-r border-slate-800 flex flex-row md:flex-col overflow-x-auto md:overflow-y-auto shrink-0 scrollbar-hide">
          <div className="p-6 hidden md:block">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Project Info</h3>
          </div>
          <div className="flex md:flex-col p-2 md:p-3 gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap md:whitespace-normal
                  ${activeTab === tab.id 
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }
                `}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 relative">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default ProjectInfo;