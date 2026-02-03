
import React from 'react';
import { UserSettings } from '../types';

interface SettingsProps {
  settings: UserSettings;
  onUpdate: (settings: UserSettings) => void;
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onUpdate, onBack }) => {
  const toggleDarkMode = () => {
    const newVal = !settings.darkMode;
    onUpdate({ ...settings, darkMode: newVal });
    if (newVal) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
          ⬅️
        </button>
        <h2 className="text-2xl font-bold">Configuración</h2>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="p-6 border-b dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-2xl">🌙</span>
            <div>
              <p className="font-bold">Modo Oscuro</p>
              <p className="text-xs text-slate-500">Cambia la interfaz a colores oscuros.</p>
            </div>
          </div>
          <button 
            onClick={toggleDarkMode}
            className={`w-14 h-8 rounded-full relative transition-colors ${settings.darkMode ? 'bg-indigo-600' : 'bg-slate-300'}`}
          >
            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all ${settings.darkMode ? 'left-7' : 'left-1'}`}></div>
          </button>
        </div>

        <div className="p-6 border-b dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-2xl">⏱️</span>
            <div>
              <p className="font-bold">Temporizador de Examen</p>
              <p className="text-xs text-slate-500">Activar límite de tiempo en simulacros.</p>
            </div>
          </div>
          <button 
            onClick={() => onUpdate({ ...settings, timerEnabled: !settings.timerEnabled })}
            className={`w-14 h-8 rounded-full relative transition-colors ${settings.timerEnabled ? 'bg-emerald-600' : 'bg-slate-300'}`}
          >
            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all ${settings.timerEnabled ? 'left-7' : 'left-1'}`}></div>
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-2xl">⌛</span>
            <div>
              <p className="font-bold">Duración del Examen</p>
              <p className="text-xs text-slate-500">Tiempo total permitido por examen (minutos).</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <input 
              type="range" 
              min="10" 
              max="120" 
              step="5"
              value={settings.examDurationMinutes}
              onChange={(e) => onUpdate({ ...settings, examDurationMinutes: parseInt(e.target.value) })}
              className="flex-1 accent-indigo-600"
            />
            <span className="font-black text-indigo-600 w-16 text-center">{settings.examDurationMinutes} min</span>
          </div>
        </div>
      </div>

      <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl border border-indigo-100 dark:border-indigo-800/50">
        <h4 className="font-bold text-indigo-700 dark:text-indigo-400 mb-2">Sobre MedSimula USMP</h4>
        <p className="text-sm text-indigo-600 dark:text-indigo-300 leading-relaxed">
          Esta aplicación utiliza inteligencia artificial para generar preguntas alineadas al formato real de la Universidad de San Martín de Porres. Ideal para estudiantes de 5to de secundaria y pre-universitarios que postulan a Medicina.
        </p>
      </div>

      <p className="text-center text-[10px] text-slate-400 uppercase tracking-widest font-bold">Versión 1.0.0 Alpha • Desarrollado por Educación Senior</p>
    </div>
  );
};

export default Settings;
