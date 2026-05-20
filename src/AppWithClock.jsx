import React, { useState } from 'react';
import App from './App';
import DigitalClock from './components/DigitalClock';
import { Clock, Ruler } from 'lucide-react';

export default function AppWithClock() {
  const [currentApp, setCurrentApp] = useState('rpg'); // 'rpg' ou 'clock'

  return (
    <div className="min-h-screen bg-slate-900">
      {currentApp === 'rpg' ? (
        <>
          <button
            onClick={() => setCurrentApp('clock')}
            className="fixed bottom-4 right-4 z-50 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-colors flex items-center gap-2"
            title="Ver Relógio Global"
          >
            <Clock size={20} />
          </button>
          <App />
        </>
      ) : (
        <>
          <button
            onClick={() => setCurrentApp('rpg')}
            className="fixed bottom-4 right-4 z-50 bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-full shadow-lg transition-colors flex items-center gap-2"
            title="Voltar ao RPG"
          >
            <Ruler size={20} />
          </button>
          <DigitalClock />
        </>
      )}
    </div>
  );
}
