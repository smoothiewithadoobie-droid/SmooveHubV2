import { Heart, Code, Sparkles, Crown, Zap } from 'lucide-react';

export function CreditsPage() {
  return (
    <div className="h-full flex items-center justify-center p-8">
      <div className="text-center space-y-8 max-w-md">
        <div className="flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full opacity-75 blur-2xl group-hover:opacity-100 transition-opacity animate-pulse-slow"></div>
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 via-violet-600 to-purple-700 flex items-center justify-center text-5xl font-bold text-white shadow-2xl border-4 border-purple-400/50">
                S
              </div>
              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full p-3 border-2 border-yellow-300/50 shadow-lg shadow-yellow-500/50">
                <Crown className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-purple-400 animate-pulse-slow">
            Smoove Hub
          </h2>
          <p className="text-xl text-purple-300/70 font-semibold">V2.0 Complete Redesign</p>
        </div>

        <div className="space-y-3">
          <div className="bg-black/60 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 relative overflow-hidden group hover:border-purple-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 text-purple-400 mb-3">
                <Code className="w-6 h-6" />
                <span className="font-bold text-lg">CREATED BY</span>
              </div>
              <p className="text-white font-bold text-2xl tracking-wide">Smoothie</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-600/20 via-purple-600/20 to-pink-600/20 border border-pink-500/30 rounded-xl p-6 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-500/10 to-transparent animate-shimmer"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 text-pink-400 mb-3">
                <Heart className="w-6 h-6" />
                <span className="font-bold text-lg">MADE WITH LOVE</span>
              </div>
              <p className="text-purple-200">For the Roblox community</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 pt-4">
          <div className="flex items-center gap-2 text-purple-400">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-semibold">Advanced</span>
          </div>
          <div className="w-px h-6 bg-purple-500/30"></div>
          <div className="flex items-center gap-2 text-purple-400">
            <Zap className="w-5 h-5" />
            <span className="text-sm font-semibold">Powerful</span>
          </div>
        </div>

        <div className="pt-4">
          <p className="text-purple-400/50 text-xs font-mono">
            © 2024 Smoove Hub • All Rights Reserved
          </p>
        </div>

        <style>{`
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .animate-shimmer {
            animation: shimmer 4s infinite;
          }
        `}</style>
      </div>
    </div>
  );
}