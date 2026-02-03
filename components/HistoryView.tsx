
import React from 'react';
import { ExamResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface HistoryViewProps {
  history: ExamResult[];
  onBack: () => void;
  onClear: () => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ history, onBack, onClear }) => {
  const chartData = [...history].reverse().slice(-10).map(r => ({
    name: r.subjectName.substring(0, 5),
    score: (r.correctAnswers / r.totalQuestions) * 100,
    full: r.subjectName
  }));

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
            ⬅️
          </button>
          <h2 className="text-2xl font-bold">Historial de Progreso</h2>
        </div>
        {history.length > 0 && (
          <button onClick={() => { if(confirm('¿Borrar todo el historial?')) onClear(); }} className="text-sm text-red-500 hover:underline">
            Borrar todo
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700">
          <span className="text-6xl mb-4 block">📈</span>
          <h3 className="text-xl font-bold mb-2">Aún no hay intentos</h3>
          <p className="text-slate-500 max-w-xs mx-auto">Tus resultados aparecerán aquí una vez que completes tu primer simulacro.</p>
        </div>
      ) : (
        <>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
            <h3 className="text-lg font-bold mb-6">Últimos 10 resultados (%)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.score >= 70 ? '#10b981' : entry.score >= 50 ? '#f59e0b' : '#ef4444'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold">Detalle de Intentos</h3>
            {history.map((res) => (
              <div key={res.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center text-xl`}>
                    📋
                  </div>
                  <div>
                    <h4 className="font-bold">{res.subjectName}</h4>
                    <p className="text-xs text-slate-400">{res.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-lg font-black">{res.correctAnswers}/{res.totalQuestions}</p>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Correctas</p>
                  </div>
                  <div className={`px-4 py-1.5 rounded-lg text-xs font-bold ${
                    res.performanceLevel === 'Excelente' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' :
                    res.performanceLevel === 'Bueno' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400' :
                    res.performanceLevel === 'Regular' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400' :
                    'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                  }`}>
                    {res.performanceLevel}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HistoryView;
