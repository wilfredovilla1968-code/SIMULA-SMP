
import React from 'react';

interface HomeProps {
  onStartExam: () => void;
  onHistory: () => void;
  onSettings: () => void;
}

const Home: React.FC<HomeProps> = ({ onStartExam, onHistory, onSettings }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold mb-4 border border-white/30">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            PROSPECTO USMP 2024-II ACTUALIZADO
          </div>
          <h2 className="text-3xl font-bold mb-2">¡Prepárate para el éxito!</h2>
          <p className="text-indigo-100 mb-6 max-w-md">Simulador de alta fidelidad para el examen de admisión de Medicina Humana USMP.</p>
          <button 
            onClick={onStartExam}
            className="bg-white text-indigo-700 px-8 py-3 rounded-full font-bold shadow-md hover:bg-indigo-50 transition-colors"
          >
            Iniciar Simulacro
          </button>
        </div>
        <div className="absolute right-0 bottom-0 transform translate-x-10 translate-y-10 opacity-10">
          <span className="text-9xl">🩺</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button 
          onClick={onStartExam}
          className="group p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 dark:border-slate-700 flex items-center gap-4 text-left"
        >
          <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
            📚
          </div>
          <div>
            <h3 className="font-bold">Elegir Materia</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Practica temas específicos del balotario.</p>
          </div>
        </button>

        <button 
          onClick={onHistory}
          className="group p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 dark:border-slate-700 flex items-center gap-4 text-left"
        >
          <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
            📊
          </div>
          <div>
            <h3 className="font-bold">Análisis de Progreso</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Mira tu evolución por área académica.</p>
          </div>
        </button>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/30 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Contenido Garantizado</h4>
        <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-1">✅ Ciencias de la Salud</div>
          <div className="flex items-center gap-1">✅ Aptitud Universitaria</div>
          <div className="flex items-center gap-1">✅ Cultura General USMP</div>
        </div>
      </div>

      <button 
        onClick={onSettings}
        className="w-full p-4 bg-slate-100 dark:bg-slate-800/50 rounded-2xl text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
      >
        <span>⚙️</span> Configuración del Simulador
      </button>
    </div>
  );
};

export default Home;
