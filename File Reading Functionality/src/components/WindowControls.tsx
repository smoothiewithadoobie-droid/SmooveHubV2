import { Minus, X } from 'lucide-react';

interface WindowControlsProps {
  minimized: boolean;
  onMinimize: () => void;
}

export function WindowControls({ minimized, onMinimize }: WindowControlsProps) {
  return (
    <div className="absolute top-4 right-4 flex gap-2 z-10 no-drag">
      <button
        onClick={onMinimize}
        className="w-12 h-12 flex items-center justify-center bg-black/60 hover:bg-purple-600/40 rounded-xl transition-all border border-purple-500/30 backdrop-blur-sm group"
      >
        <Minus className="w-5 h-5 text-purple-300 group-hover:text-purple-100 transition-colors" />
      </button>
      <button
        onClick={() => window.location.reload()}
        className="w-12 h-12 flex items-center justify-center bg-red-600/40 hover:bg-red-600/60 rounded-xl transition-all border border-red-500/30 backdrop-blur-sm group"
      >
        <X className="w-5 h-5 text-red-300 group-hover:text-red-100 transition-colors" />
      </button>
    </div>
  );
}