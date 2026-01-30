import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainPage } from './components/MainPage';
import { FeaturesPage } from './components/FeaturesPage';
import { CurrencyPage } from './components/CurrencyPage';
import { CreditsPage } from './components/CreditsPage';
import { WindowControls } from './components/WindowControls';

export default function App() {
  const [activeTab, setActiveTab] = useState('Main');
  const [minimized, setMinimized] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.no-drag')) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragStart]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/20 via-black to-purple-900/20 animate-pulse"></div>
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px] animate-float"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-violet-600/30 rounded-full blur-[120px] animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px] animate-pulse-slow"></div>
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div
        className={`relative bg-black/40 backdrop-blur-xl border-2 border-purple-500/30 rounded-2xl shadow-2xl transition-all duration-300 ${
          minimized ? 'w-[900px] h-[80px]' : 'w-[900px] h-[700px]'
        }`}
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
          cursor: isDragging ? 'grabbing' : 'default',
          boxShadow: '0 0 60px rgba(139, 92, 246, 0.4), inset 0 0 60px rgba(139, 92, 246, 0.05)'
        }}
        onMouseDown={handleMouseDown}
      >
        {/* Animated border glow */}
        <div className="absolute -inset-[2px] bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 rounded-2xl opacity-50 blur-sm animate-border-glow -z-10"></div>
        
        <WindowControls minimized={minimized} onMinimize={() => setMinimized(!minimized)} />

        <div className="flex h-full">
          <Sidebar activeTab={activeTab} onTabChange={setActiveTab} minimized={minimized} />

          {!minimized && (
            <div className="flex-1 p-5 overflow-hidden">
              <div className="h-full bg-black/30 backdrop-blur-sm rounded-xl border border-purple-500/20 overflow-hidden relative">
                {/* Inner glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent pointer-events-none"></div>
                
                {activeTab === 'Main' && <MainPage />}
                {activeTab === 'Features' && <FeaturesPage />}
                {activeTab === 'Currency' && <CurrencyPage />}
                {activeTab === 'Credits' && <CreditsPage />}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, 30px) scale(1.1); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, -30px) scale(1.1); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.2; }
        }
        @keyframes border-glow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
        .animate-border-glow {
          animation: border-glow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}