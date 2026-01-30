interface SliderFeatureProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export function SliderFeature({ label, value, min, max, onChange }: SliderFeatureProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="bg-black/40 backdrop-blur-sm rounded-xl p-5 border border-purple-500/30 hover:border-purple-500/50 transition-all group">
      <div className="flex justify-between items-center mb-4">
        <span className="text-white font-semibold text-lg">{label}</span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-400 font-bold text-xl">{value}</span>
      </div>
      <div className="relative h-3 bg-black/50 rounded-full overflow-hidden border border-purple-500/20">
        <div
          className="absolute h-full bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 transition-all shadow-lg shadow-purple-500/50"
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
      </div>
      <div className="flex justify-between mt-2 text-xs text-purple-300/50">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}