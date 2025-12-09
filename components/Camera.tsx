import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import { Camera as CameraIcon, CameraOff, RefreshCw, Lock, Video } from 'lucide-react';

interface CameraProps {
  onCapture: (base64Image: string) => void;
  isAnalyzing: boolean;
}

export interface CameraHandle {
  capture: () => void;
}

const Camera = forwardRef<CameraHandle, CameraProps>(({ onCapture, isAnalyzing }, ref) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<{ type: 'permission' | 'other'; message: string } | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [permissionGranted, setPermissionGranted] = useState<boolean>(false);

  const checkPermissionAndStart = async () => {
    setIsInitializing(true);
    
    // Feature detection for Permissions API
    if (navigator.permissions && navigator.permissions.query) {
      try {
        const result = await navigator.permissions.query({ name: 'camera' as any });
        
        if (result.state === 'granted') {
          // If already granted, start immediately
          startCamera();
        } else {
          // If prompt or denied, show UI to request manually
          setPermissionGranted(false);
          setIsInitializing(false);
        }

        // Listen for changes
        result.onchange = () => {
          if (result.state === 'granted') {
             startCamera();
          }
        };
      } catch (e) {
        // Fallback if query fails (e.g. Firefox 'camera' name issue)
        // Just try to start it, let the browser prompt handle it
        startCamera();
      }
    } else {
      // Browser doesn't support permissions API, try to start directly
      startCamera();
    }
  };

  const startCamera = async () => {
    setIsInitializing(true);
    setError(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError({ type: 'other', message: 'Camera API is not supported in this browser.' });
      setIsInitializing(false);
      return;
    }

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'user', 
          width: { ideal: 1280 }, 
          height: { ideal: 720 } 
        },
        audio: false
      });
      
      setStream(mediaStream);
      setPermissionGranted(true);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play().catch(e => console.warn("Auto-play blocked:", e));
        };
      }
    } catch (err: any) {
      console.error("Error accessing camera:", err);
      setPermissionGranted(false);
      
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError({ 
          type: 'permission', 
          message: 'Camera permission was denied. Please allow access to use the app.' 
        });
      } else if (err.name === 'NotFoundError') {
        setError({ 
          type: 'other', 
          message: 'No camera device found.' 
        });
      } else {
        setError({ 
          type: 'other', 
          message: err.message || 'Failed to start camera.' 
        });
      }
    } finally {
      setIsInitializing(false);
    }
  };

  // Initial mount
  useEffect(() => {
    let mounted = true;
    checkPermissionAndStart();

    return () => {
      mounted = false;
      // Cleanup tracks if they exist
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []); // Only run on mount

  // Watch for stream changes to cleanup old streams
  useEffect(() => {
    return () => {
      if (stream) {
         // This runs when stream changes or component unmounts
         // But we only want to stop tracks if the component is unmounting or we are switching streams
         // The main cleanup is in the mount effect, but strict mode might cause issues.
         // Let's rely on the ref cleanup logic or manual cleanup.
      }
    };
  }, [stream]);

  useImperativeHandle(ref, () => ({
    capture: () => {
      if (videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          
          const context = canvas.getContext('2d');
          if (context) {
            context.translate(canvas.width, 0);
            context.scale(-1, 1);
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            context.setTransform(1, 0, 0, 1, 0, 0);
            
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            onCapture(dataUrl);
          }
        }
      }
    }
  }));

  // Render "Enable Camera" screen if not granted and not initializing and no error yet
  if (!stream && !isInitializing && !error && !permissionGranted) {
    return (
      <div className="w-full aspect-video bg-slate-800 rounded-3xl flex flex-col items-center justify-center text-slate-400 p-6 border-2 border-slate-700 border-dashed shadow-inner group cursor-pointer hover:border-cyan-500/50 transition-colors" onClick={startCamera}>
        <div className="p-4 bg-slate-700 rounded-full mb-4 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all">
          <Video className="w-10 h-10 text-cyan-400" />
        </div>
        <p className="text-center mb-2 font-bold text-slate-200 text-lg">Enable Camera</p>
        <p className="text-center mb-8 text-sm max-w-xs text-slate-500">
          SignSpeak needs camera access to see and interpret your gestures.
        </p>
        <button 
          onClick={(e) => { e.stopPropagation(); startCamera(); }}
          className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl text-white font-bold shadow-lg shadow-cyan-900/20 flex items-center gap-2 transform hover:-translate-y-0.5 transition-all"
        >
          Allow Camera Access
        </button>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full aspect-video bg-slate-800 rounded-3xl flex flex-col items-center justify-center text-slate-400 p-6 border-2 border-slate-700 border-dashed shadow-inner">
        {error.type === 'permission' ? (
          <Lock className="w-12 h-12 mb-4 text-amber-400" />
        ) : (
          <CameraOff className="w-12 h-12 mb-4 text-red-400" />
        )}
        
        <p className="text-center mb-2 font-bold text-slate-200 text-lg">
          {error.type === 'permission' ? 'Permission Needed' : 'Camera Error'}
        </p>
        <p className="text-center mb-8 text-sm max-w-xs text-slate-500">
          {error.message}
        </p>
        
        <button 
          onClick={startCamera}
          className="px-6 py-3 bg-slate-700 hover:bg-slate-600 active:bg-slate-800 rounded-xl text-white transition-all flex items-center gap-2 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          <RefreshCw className="w-4 h-4" /> 
          {error.type === 'permission' ? 'Request Access Again' : 'Try Again'}
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-black shadow-2xl ring-4 ring-slate-800 aspect-[4/3] md:aspect-video group">
      {/* Video Element */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`w-full h-full object-cover transform scale-x-[-1] transition-opacity duration-500 ${isAnalyzing ? 'opacity-50 blur-sm' : 'opacity-100'}`}
      />
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Loading Overlay */}
      {isInitializing && !stream && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 z-30">
          <div className="w-12 h-12 border-4 border-slate-700 border-t-cyan-500 rounded-full animate-spin mb-4"></div>
          <p className="text-slate-400 text-sm font-medium animate-pulse">Initializing camera...</p>
        </div>
      )}

      {/* Status Indicator */}
      <div className={`absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/10 z-20 transition-opacity duration-300 ${stream ? 'opacity-100' : 'opacity-0'}`}>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
        <span className="text-[10px] font-bold text-white/90 uppercase tracking-widest">Live Feed</span>
      </div>

      {/* Analyzing Overlay */}
      {isAnalyzing && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full animate-pulse"></div>
            <div className="relative bg-slate-900/80 p-4 rounded-2xl border border-cyan-500/30 backdrop-blur-sm shadow-2xl">
              <CameraIcon className="w-8 h-8 text-cyan-400 animate-bounce" />
            </div>
          </div>
          <p className="mt-6 text-cyan-400 font-bold tracking-widest uppercase text-sm animate-pulse drop-shadow-md">Analyzing Gesture...</p>
        </div>
      )}
      
      {/* Grid Overlay for Composition (Subtle) */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-500">
        <div className="w-full h-full border-2 border-white/20 rounded-3xl box-border relative">
            <div className="absolute top-1/3 left-0 w-full h-px bg-white/20"></div>
            <div className="absolute top-2/3 left-0 w-full h-px bg-white/20"></div>
            <div className="absolute left-1/3 top-0 h-full w-px bg-white/20"></div>
            <div className="absolute left-2/3 top-0 h-full w-px bg-white/20"></div>
        </div>
      </div>
    </div>
  );
});

Camera.displayName = 'Camera';

export default Camera;