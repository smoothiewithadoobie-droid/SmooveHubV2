import { useState } from 'react';
import { ToggleFeature } from './ToggleFeature';
import { SliderFeature } from './SliderFeature';
import { Gamepad2, Zap, Eye, Footprints, Rocket, RefreshCw, MousePointer, Users, Code, Hammer, Ban, Search, UserX } from 'lucide-react';

export function FeaturesPage() {
  const [features, setFeatures] = useState({
    noclip: false,
    fly: false,
    invisibility: false,
    walkSpeed: false,
    jumpPower: false,
  });

  const [walkSpeedValue, setWalkSpeedValue] = useState(16);
  const [jumpPowerValue, setJumpPowerValue] = useState(50);

  const toggleFeature = (feature: string) => {
    setFeatures((prev) => ({ ...prev, [feature]: !prev[feature as keyof typeof prev] }));
  };

  const resetValues = () => {
    setWalkSpeedValue(16);
    setJumpPowerValue(50);
    setFeatures((prev) => ({ ...prev, walkSpeed: false, jumpPower: false }));
  };

  return (
    <div className="h-full overflow-y-auto p-5 space-y-3 relative z-10">
      <ToggleFeature
        icon={<Eye className="w-5 h-5" />}
        label="Noclip"
        enabled={features.noclip}
        onToggle={() => toggleFeature('noclip')}
        keybind="X"
      />

      <ToggleFeature
        icon={<Rocket className="w-5 h-5" />}
        label="Fly"
        enabled={features.fly}
        onToggle={() => toggleFeature('fly')}
        keybind="G"
      />

      <ToggleFeature
        icon={<Zap className="w-5 h-5" />}
        label="Invisibility"
        enabled={features.invisibility}
        onToggle={() => toggleFeature('invisibility')}
        keybind="V"
      />

      <ToggleFeature
        icon={<Footprints className="w-5 h-5" />}
        label="WalkSpeed Toggle"
        enabled={features.walkSpeed}
        onToggle={() => toggleFeature('walkSpeed')}
        keybind="B"
      />

      <SliderFeature
        label="WalkSpeed Value"
        value={walkSpeedValue}
        min={16}
        max={500}
        onChange={setWalkSpeedValue}
      />

      <ToggleFeature
        icon={<Gamepad2 className="w-5 h-5" />}
        label="JumpPower Toggle"
        enabled={features.jumpPower}
        onToggle={() => toggleFeature('jumpPower')}
        keybind="N"
      />

      <SliderFeature
        label="JumpPower Value"
        value={jumpPowerValue}
        min={50}
        max={500}
        onChange={setJumpPowerValue}
      />

      <button
        onClick={resetValues}
        className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-500/30"
      >
        <RefreshCw className="w-5 h-5" />
        Reset WS & JP to Default
      </button>

      <div className="bg-black/40 backdrop-blur-sm rounded-xl p-3 border border-purple-500/30 hover:border-purple-500/50 transition-all">
        <button className="w-full py-3 px-4 bg-gradient-to-r from-purple-600/50 to-violet-600/50 hover:from-purple-600 hover:to-violet-600 rounded-lg text-white font-semibold transition-all flex items-center justify-center gap-2 relative overflow-hidden group">
          <MousePointer className="w-5 h-5" />
          Teleport to Mouse
          <span className="ml-auto px-3 py-1 bg-black/60 border border-purple-500/40 rounded-lg text-sm font-mono">F</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 animate-shimmer"></div>
        </button>
      </div>

      <div className="space-y-2">
        <input
          type="text"
          placeholder="Username to kick"
          className="w-full py-3 px-4 bg-black/60 border border-purple-500/30 rounded-xl text-white placeholder-purple-300/30 focus:outline-none focus:border-purple-500/50 transition-all backdrop-blur-sm"
        />
        <button className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-500/30">
          <UserX className="w-5 h-5" />
          Kick Player (Client)
        </button>
      </div>

      <button className="w-full py-3 px-4 bg-black/60 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-500/50 rounded-xl font-semibold text-purple-200 transition-all flex items-center justify-center gap-2 backdrop-blur-sm">
        <Code className="w-5 h-5" />
        Dex Explorer
      </button>

      <button className="w-full py-3 px-4 bg-black/60 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-500/50 rounded-xl font-semibold text-purple-200 transition-all flex items-center justify-center gap-2 backdrop-blur-sm">
        <Hammer className="w-5 h-5" />
        Add Btools
      </button>

      <button className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-500/30">
        <Ban className="w-5 h-5" />
        Add Ban Hammer
      </button>

      <button className="w-full py-3 px-4 bg-black/60 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-500/50 rounded-xl font-semibold text-purple-200 transition-all flex items-center justify-center gap-2 backdrop-blur-sm">
        <Search className="w-5 h-5" />
        SimpleSpy
      </button>

      <button className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-500/30">
        <Users className="w-5 h-5" />
        Kick All Players
      </button>
    </div>
  );
}