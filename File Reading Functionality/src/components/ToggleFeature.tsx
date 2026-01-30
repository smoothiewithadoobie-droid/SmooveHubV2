import { ReactNode } from 'react';

interface ToggleFeatureProps {
  icon: ReactNode;
  label: string;
  enabled: boolean;
  onToggle: () => void;
  keybind?: string;
}

export function ToggleFeature({ icon, label, enabled, onToggle, keybind }: ToggleFeatureProps) {
  return (
    <div className="bg-black/40 backdrop-blur-sm rounded-xl p-2 border border-purple-500/30 flex items-center gap-2 hover:border-purple-500/50 transition-all group">
      <button
        onClick={onToggle}
        className={`flex-1 py-3 px-4 rounded-lg font-semibold text-white transition-all flex items-center gap-3 relative overflow-hidden ${
          enabled 
            ? 'bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg shadow-green-500/30' 
            : 'bg-gradient-to-r from-red-600 to-rose-600 shadow-lg shadow-red-500/30'
        }`}
      >
        <span className="relative z-10">{icon}</span>
        <span className="relative z-10">{label} [{enabled ? 'ON' : 'OFF'}]</span>
        {enabled && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
        )}
      </button>
      {keybind && (
        <button className="px-5 py-3 bg-black/60 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg text-purple-300 font-mono font-semibold transition-all hover:border-purple-500/50">
          {keybind}
        </button>
      )}
    </div>
  );
}