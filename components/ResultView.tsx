
import React, { useState } from 'react';
import { ExamResult, Question } from '../types';
import ChatAssistant from './ChatAssistant';

interface ResultViewProps {
  result: ExamResult | null;
  onBack: () => void;
  onRetry: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ result, onBack, onRetry }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<{question: Question, userAnswer: string} | undefined>();

  if (!result) return null;

  const percentage = (result.correctAnswers / result.totalQuestions) * 100;
  
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Excelente': return 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20';
      case 'Bueno': return 'text-blue-500 bg-blue-50 dark:bg-blue-900/20';
      case 'Regular': return 'text-amber-500 bg-amber-50 dark:bg-amber-900/20';
      default: return 'text-red-500 bg-red-50 dark:bg-red-900/20';
    }
  };

  const handleAskAI = (question: Question) => {
    setSelectedQuestion({
      question,
      userAnswer: result.answers[question.id] || ''
    });
    setIsChatOpen(true);
  };

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <ChatAssistant 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        contextQuestion={selectedQuestion}
      />

      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black tracking-tight">¡Examen Completado!</h2>
        <p className="text-slate-500">Resultados oficiales de tu simulacro {result.subjectName}.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-1 md:col-span-3 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center">
          <div className={`px-6 py-2 rounded-full text-sm font-bold mb-4 ${getLevelColor(result.performanceLevel)}`}>
            Nivel: {result.performanceLevel}
          </div>
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="80" cy="80" r="70" className="stroke-slate-100 dark:stroke-slate-700 fill-none" strokeWidth="12" />
              <circle 
                cx="80" cy="80" r="70" 
                className="stroke-indigo-600 fill-none transition-all duration-1000" 
                strokeWidth="12" 
                strokeDasharray={440} 
                strokeDashoffset={440 - (440 * percentage) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-black">{Math.round(percentage)}%</span>
              <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Puntaje</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-bold border-l-4 border-indigo-600 pl-4">Revisión Detallada</h3>
        <div className="space-y-4">
          {result.questions?.map((q, idx) => {
            const isCorrect = result.answers[q.id] === q.correctAnswer;
            return (
              <div key={q.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm transition-all hover:shadow-md">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex gap-3">
                    <span className="font-bold text-slate-400">#{idx + 1}</span>
                    <div>
                      <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1 block">{q.topic}</span>
                      <p className="font-medium text-slate-800 dark:text-slate-200">{q.text}</p>
                    </div>
                  </div>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-lg ${isCorrect ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                    {isCorrect ? '✓' : '✕'}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Tu respuesta</p>
                    <p className={`text-sm font-bold ${isCorrect ? 'text-emerald-600' : 'text-red-600'}`}>
                      {result.answers[q.id] ? `${result.answers[q.id]}) ${q.options.find(o => o.key === result.answers[q.id])?.text}` : 'Sin responder'}
                    </p>
                  </div>
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-800/50">
                    <p className="text-[10px] text-emerald-500 font-bold uppercase mb-1">Respuesta Correcta</p>
                    <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      {q.correctAnswer}) {q.options.find(o => o.key === q.correctAnswer)?.text}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button 
                    onClick={() => handleAskAI(q)}
                    className="flex items-center gap-2 text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 rounded-lg transition-colors"
                  >
                    <span>🤖</span> Consultar al Tutor IA
                  </button>
                  {q.explanation && (
                    <p className="text-[10px] text-slate-400 italic max-w-xs text-right">
                      💡 {q.explanation}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-8">
        <button 
          onClick={onRetry}
          className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-600/20 transition-all"
        >
          Nuevo Intento
        </button>
        <button 
          onClick={onBack}
          className="flex-1 py-4 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
        >
          Volver al Inicio
        </button>
      </div>
    </div>
  );
};

export default ResultView;
