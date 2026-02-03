
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SubjectId, UserSettings, Question, ExamResult } from '../types';
import { generateExamQuestions } from '../services/geminiService';
import { SUBJECTS } from '../constants';

interface ExamRunnerProps {
  subjectId: SubjectId;
  settings: UserSettings;
  onFinish: (result: ExamResult) => void;
  onCancel: () => void;
}

const ExamRunner: React.FC<ExamRunnerProps> = ({ subjectId, settings, onFinish, onCancel }) => {
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(settings.examDurationMinutes * 60);
  const [isFinished, setIsFinished] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const subject = SUBJECTS.find(s => s.id === subjectId);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const generated = await generateExamQuestions(subjectId);
        setQuestions(generated);
        setLoading(false);
      } catch (error) {
        alert("Error al cargar preguntas. Por favor intenta de nuevo.");
        onCancel();
      }
    };
    fetchQuestions();
  }, [subjectId]);

  useEffect(() => {
    if (!loading && settings.timerEnabled && !isFinished) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loading, settings.timerEnabled, isFinished]);

  const handleComplete = useCallback(() => {
    setIsFinished(true);
    if (timerRef.current) clearInterval(timerRef.current);

    let correctCount = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const total = questions.length;
    const percentage = (correctCount / total) * 100;
    
    let level: ExamResult['performanceLevel'] = 'Necesita mejorar';
    if (percentage >= 90) level = 'Excelente';
    else if (percentage >= 70) level = 'Bueno';
    else if (percentage >= 50) level = 'Regular';

    const result: ExamResult = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleString(),
      subjectId,
      subjectName: subject?.name || 'Materia',
      score: correctCount * 5,
      totalQuestions: total,
      timeSpentSeconds: (settings.examDurationMinutes * 60) - timeLeft,
      correctAnswers: correctCount,
      incorrectAnswers: total - correctCount,
      performanceLevel: level,
      answers,
      questions // Pasamos las preguntas al resultado
    };

    onFinish(result);
  }, [questions, answers, subjectId, subject, settings, timeLeft, onFinish]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <div className="text-center">
          <p className="text-lg font-medium">Sincronizando con el Balotario USMP...</p>
          <p className="text-sm text-slate-500">Nuestra IA está curando preguntas nivel Medicina Humana.</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-20 bg-inherit py-4 border-b dark:border-slate-700">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 ${subject?.color} text-white rounded-lg flex items-center justify-center shadow-sm`}>
            {subject?.icon}
          </div>
          <div>
            <h2 className="font-bold">{subject?.name}</h2>
            <p className="text-xs text-slate-500">Pregunta {currentIndex + 1} de {questions.length}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {settings.timerEnabled && (
            <div className={`px-4 py-2 rounded-full font-mono font-bold flex items-center gap-2 ${timeLeft < 300 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
              ⏱️ {formatTime(timeLeft)}
            </div>
          )}
          <button 
            onClick={() => { if(confirm('¿Seguro que quieres salir? Se perderá el progreso.')) onCancel(); }}
            className="text-sm font-medium text-red-500 hover:text-red-600"
          >
            Abandonar
          </button>
        </div>
      </div>

      <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
        <div className="bg-indigo-600 h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-700">
        <div className="inline-block px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-[10px] font-bold text-slate-500 mb-4 uppercase tracking-wider">
          Tema: {currentQuestion.topic || 'General'}
        </div>
        <h3 className="text-xl font-medium leading-relaxed mb-8">
          {currentQuestion.text}
        </h3>

        <div className="space-y-3">
          {currentQuestion.options.map((opt) => (
            <button
              key={opt.key}
              onClick={() => setAnswers({ ...answers, [currentQuestion.id]: opt.key })}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-4 ${
                answers[currentQuestion.id] === opt.key 
                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' 
                : 'border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600'
              }`}
            >
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                answers[currentQuestion.id] === opt.key 
                ? 'bg-indigo-600 text-white' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-500'
              }`}>
                {opt.key}
              </span>
              <span className="flex-1 text-sm md:text-base">{opt.text}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between py-4">
        <button
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(prev => prev - 1)}
          className={`px-6 py-3 rounded-xl font-bold transition-colors ${
            currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600'
          }`}
        >
          Anterior
        </button>

        {currentIndex === questions.length - 1 ? (
          <button
            onClick={handleComplete}
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/20 transition-all"
          >
            Finalizar y Calificar
          </button>
        ) : (
          <button
            onClick={() => setCurrentIndex(prev => prev + 1)}
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all"
          >
            Siguiente
          </button>
        )}
      </div>

      <div className="grid grid-cols-10 gap-2 p-4 bg-slate-100 dark:bg-slate-800/50 rounded-xl">
        {questions.map((q, idx) => (
          <button
            key={q.id}
            onClick={() => setCurrentIndex(idx)}
            className={`h-8 rounded-md flex items-center justify-center text-xs font-bold transition-all ${
              idx === currentIndex ? 'ring-2 ring-indigo-500' : ''
            } ${
              answers[q.id] ? 'bg-indigo-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExamRunner;
