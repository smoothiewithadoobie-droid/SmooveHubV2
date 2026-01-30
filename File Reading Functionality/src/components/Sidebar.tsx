interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  minimized: boolean;
}

const tabs = ['Main', 'Features', 'Currency', 'Credits'];

export function Sidebar({ activeTab, onTabChange, minimized }: SidebarProps) {
  return (
    <div className="w-[200px] bg-black/50 backdrop-blur-sm border-r border-purple-500/20 rounded-l-2xl flex flex-col relative overflow-hidden">
      {/* Sidebar gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent pointer-events-none"></div>
      
      <div className="h-[80px] flex flex-col items-center justify-center border-b border-purple-500/20 relative z-10">
        <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-400 to-purple-400 font-bold text-3xl tracking-wider animate-pulse-slow">
          SMOOVE
        </h1>
        <p className="text-purple-300/60 text-xs tracking-widest mt-1">HUB V2</p>
      </div>

      {!minimized && (
        <div className="flex-1 p-4 space-y-3 overflow-y-auto relative z-10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`w-full py-3 px-4 rounded-xl font-semibold transition-all relative overflow-hidden group ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-black/40 text-purple-200 hover:bg-black/60 border border-purple-500/20'
              }`}
            >
              {activeTab === tab && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>
      )}

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}