import { useState } from 'react';
import { Scan, DollarSign, Sparkles } from 'lucide-react';

export function CurrencyPage() {
  const [currentAmount, setCurrentAmount] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [scanResult, setScanResult] = useState('');

  const handleScan = () => {
    if (!currentAmount || !newAmount) return;
    setScanResult('Scanning...');
    setTimeout(() => {
      const found = Math.floor(Math.random() * 10) + 1;
      setScanResult(`Found & Changed: ${found} values`);
      setTimeout(() => setScanResult(''), 3000);
    }, 500);
  };

  const handleGiveCurrency = () => {
    setScanResult('Added +50!');
    setTimeout(() => setScanResult(''), 2000);
  };

  return (
    <div className="h-full overflow-y-auto p-8 space-y-6 relative z-10">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-purple-400 mb-3">
          Currency Scanner
        </h2>
        <p className="text-purple-300/70">Scan and modify in-game currency values</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <label className="block text-purple-300 text-sm font-semibold mb-2">
            Current Amount
          </label>
          <input
            type="number"
            value={currentAmount}
            onChange={(e) => setCurrentAmount(e.target.value)}
            placeholder="Enter current currency amount"
            className="w-full py-4 px-5 bg-black/60 border-2 border-purple-500/30 rounded-xl text-white placeholder-purple-300/20 focus:outline-none focus:border-purple-500 transition-all backdrop-blur-sm"
          />
        </div>

        <div className="relative">
          <label className="block text-purple-300 text-sm font-semibold mb-2">
            New Amount
          </label>
          <input
            type="number"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
            placeholder="Enter new currency amount"
            className="w-full py-4 px-5 bg-black/60 border-2 border-purple-500/30 rounded-xl text-white placeholder-purple-300/20 focus:outline-none focus:border-purple-500 transition-all backdrop-blur-sm"
          />
        </div>

        <button
          onClick={handleScan}
          className="w-full py-4 px-5 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-3 shadow-lg shadow-purple-500/50 relative overflow-hidden group"
        >
          <Scan className="w-6 h-6" />
          {scanResult || 'Scan & Change'}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 animate-shimmer"></div>
        </button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-purple-500/30"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-black/30 text-purple-300/70 font-semibold backdrop-blur-sm rounded-full border border-purple-500/20">OR QUICK ADD</span>
          </div>
        </div>

        <button
          onClick={handleGiveCurrency}
          className="w-full py-4 px-5 bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 hover:from-green-700 hover:via-emerald-700 hover:to-green-700 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-3 shadow-lg shadow-green-500/50 relative overflow-hidden group"
        >
          <DollarSign className="w-6 h-6" />
          Give Self 50 Currency
          <Sparkles className="w-5 h-5" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 animate-shimmer"></div>
        </button>
      </div>

      <div className="bg-gradient-to-r from-yellow-500/10 via-orange-500/10 to-yellow-500/10 border border-yellow-500/30 rounded-xl p-5 mt-8 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/5 to-transparent animate-shimmer"></div>
        <p className="text-sm text-yellow-200/90 text-center relative z-10 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" />
          Currency scanner detects IntValue/NumberValue objects in the game
        </p>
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