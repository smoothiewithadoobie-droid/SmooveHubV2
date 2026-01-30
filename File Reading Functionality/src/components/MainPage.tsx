import { useState, useEffect } from 'react';
import { Activity, Wifi, Zap, Cpu } from 'lucide-react';

export function MainPage() {
  const [fps, setFps] = useState(60);
  const [ping, setPing] = useState(45);

  useEffect(() => {
    const interval = setInterval(() => {
      setFps(Math.floor(Math.random() * 20) + 50);
      setPing(Math.floor(Math.random() * 50) + 20);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full overflow-y-auto p-8 space-y-8 relative z-10">
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-purple-400 animate-pulse-slow">
          Welcome to Smoove Hub
        </h2>
        <p className="text-purple-300/70 text-lg">The most advanced script hub experience</p>
      </div>

      <div className="flex justify-center">
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full opacity-75 blur-xl group-hover:opacity-100 transition-opacity animate-pulse-slow"></div>
          <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-purple-600 via-violet-600 to-purple-700 flex items-center justify-center text-6xl font-bold text-white shadow-2xl border-2 border-purple-400/50">
            S
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black/40 backdrop-blur-sm rounded-xl p-5 border border-purple-500/30 relative overflow-hidden group hover:border-purple-500/50 transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-6 h-6 text-purple-400" />
              <span className="text-purple-300/70 text-sm font-medium">FRAMES PER SECOND</span>
            </div>
            <p className="text-4xl font-bold text-white">{fps}</p>
            <div className="mt-2 h-1 bg-black/50 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-violet-500 animate-pulse" style={{width: `${fps}%`}}></div>
            </div>
          </div>
        </div>

        <div className="bg-black/40 backdrop-blur-sm rounded-xl p-5 border border-purple-500/30 relative overflow-hidden group hover:border-purple-500/50 transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Wifi className="w-6 h-6 text-purple-400" />
              <span className="text-purple-300/70 text-sm font-medium">NETWORK LATENCY</span>
            </div>
            <p className="text-4xl font-bold text-white">{ping}<span className="text-2xl text-purple-300">ms</span></p>
            <div className="mt-2 h-1 bg-black/50 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 animate-pulse" style={{width: `${100-ping}%`}}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-600/20 via-violet-600/20 to-purple-600/20 border border-purple-500/30 rounded-xl p-5 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent animate-shimmer"></div>
        <div className="relative z-10 flex items-center justify-center gap-3">
          <Zap className="w-5 h-5 text-purple-400" />
          <p className="text-sm text-purple-200">
            Press <kbd className="px-3 py-1.5 bg-black/60 rounded-lg border border-purple-500/40 font-mono text-purple-300 shadow-lg">RightCtrl</kbd> to toggle UI visibility
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4 text-center">
          <Cpu className="w-6 h-6 text-purple-400 mx-auto mb-2" />
          <p className="text-xs text-purple-300/60 mb-1">STATUS</p>
          <p className="text-sm font-semibold text-green-400">ACTIVE</p>
        </div>
        <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4 text-center">
          <Zap className="w-6 h-6 text-purple-400 mx-auto mb-2" />
          <p className="text-xs text-purple-300/60 mb-1">FEATURES</p>
          <p className="text-sm font-semibold text-purple-300">15+</p>
        </div>
        <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4 text-center">
          <Activity className="w-6 h-6 text-purple-400 mx-auto mb-2" />
          <p className="text-xs text-purple-300/60 mb-1">VERSION</p>
          <p className="text-sm font-semibold text-purple-300">2.0</p>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
      `}</style>
    </div>
  );
}