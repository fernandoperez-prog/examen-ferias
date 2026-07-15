import { useState } from 'react';
import Ferias from './components/Ferias';
import Stands from './components/Stands';

export default function App() {
  const [tab, setTab] = useState('ferias');

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-indigo-700 text-white p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <h1 className="font-bold text-xl">🎪 Ferias de Emprendimiento</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setTab('ferias')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              tab === 'ferias' ? 'bg-white text-indigo-700' : 'bg-indigo-500 hover:bg-indigo-400'
            }`}
          >
            Ferias
          </button>
          <button
            onClick={() => setTab('stands')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              tab === 'stands' ? 'bg-white text-indigo-700' : 'bg-indigo-500 hover:bg-indigo-400'
            }`}
          >
            Stands
          </button>
        </div>
      </nav>
      <main className="p-4 max-w-6xl mx-auto">
        {tab === 'ferias' ? <Ferias /> : <Stands />}
      </main>
    </div>
  );
}