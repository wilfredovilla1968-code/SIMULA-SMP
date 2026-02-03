
import React from 'react';
import { SubjectId } from '../types';
import { SUBJECTS } from '../constants';

interface SubjectSelectorProps {
  onSelect: (id: SubjectId) => void;
  onBack: () => void;
}

const SubjectSelector: React.FC<SubjectSelectorProps> = ({ onSelect, onBack }) => {
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
          ⬅️
        </button>
        <h2 className="text-2xl font-bold">Selecciona una Materia</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SUBJECTS.map((sub) => (
          <button
            key={sub.id}
            onClick={() => onSelect(sub.id)}
            className="group p-5 bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-slate-100 dark:border-slate-700 text-left relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 ${sub.color} opacity-5 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-125`}></div>
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 ${sub.color} text-white rounded-xl flex items-center justify-center text-2xl shadow-inner`}>
                {sub.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">{sub.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{sub.description}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-end">
              <span className="text-xs font-bold text-slate-400 group-hover:text-indigo-500 transition-colors uppercase tracking-widest">Empezar ➔</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SubjectSelector;
