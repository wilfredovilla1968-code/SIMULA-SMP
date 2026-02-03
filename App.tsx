
import React, { useState, useEffect, useCallback } from 'react';
import { View, SubjectId, ExamResult, UserSettings, Question } from './types';
import { SUBJECTS } from './constants';
import Home from './components/Home';
import SubjectSelector from './components/SubjectSelector';
import ExamRunner from './components/ExamRunner';
import ResultView from './components/ResultView';
import HistoryView from './components/HistoryView';
import Settings from './components/Settings';
import Layout from './components/Layout';
import ChatAssistant from './components/ChatAssistant';

const App: React.FC = () => {
  const [view, setView] = useState<View>('HOME');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | null>(null);
  const [history, setHistory] = useState<ExamResult[]>([]);
  const [lastResult, setLastResult] = useState<ExamResult | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [settings, setSettings] = useState<UserSettings>({
    darkMode: false,
    timerEnabled: true,
    examDurationMinutes: 40,
  });

  // Load persistence
  useEffect(() => {
    const savedHistory = localStorage.getItem('medsimula_history');
    if (savedHistory) setHistory(JSON.parse(savedHistory));

    const savedSettings = localStorage.getItem('medsimula_settings');
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      setSettings(parsed);
      if (parsed.darkMode) document.documentElement.classList.add('dark');
    }
  }, []);

  // Update classes for dark mode
  useEffect(() => {
    if (settings.darkMode) {
      document.body.classList.add('bg-slate-900', 'text-white');
      document.body.classList.remove('bg-slate-50', 'text-slate-900');
    } else {
      document.body.classList.add('bg-slate-50', 'text-slate-900');
      document.body.classList.remove('bg-slate-900', 'text-white');
    }
  }, [settings.darkMode]);

  const saveResult = useCallback((result: ExamResult) => {
    const newHistory = [result, ...history];
    setHistory(newHistory);
    setLastResult(result);
    localStorage.setItem('medsimula_history', JSON.stringify(newHistory));
    setView('RESULTS');
  }, [history]);

  const updateSettings = useCallback((newSettings: UserSettings) => {
    setSettings(newSettings);
    localStorage.setItem('medsimula_settings', JSON.stringify(newSettings));
  }, []);

  const renderView = () => {
    switch (view) {
      case 'HOME':
        return <Home 
          onStartExam={() => setView('SUBJECT_SELECT')} 
          onHistory={() => setView('HISTORY')}
          onSettings={() => setView('SETTINGS')}
        />;
      case 'SUBJECT_SELECT':
        return <SubjectSelector 
          onSelect={(id) => {
            setSelectedSubject(id);
            setView('EXAM');
          }}
          onBack={() => setView('HOME')}
        />;
      case 'EXAM':
        if (!selectedSubject) {
          setView('HOME');
          return null;
        }
        return <ExamRunner 
          subjectId={selectedSubject}
          settings={settings}
          onFinish={saveResult}
          onCancel={() => setView('HOME')}
        />;
      case 'RESULTS':
        return <ResultView 
          result={lastResult} 
          onBack={() => setView('HOME')}
          onRetry={() => setView('EXAM')}
        />;
      case 'HISTORY':
        return <HistoryView 
          history={history} 
          onBack={() => setView('HOME')}
          onClear={() => {
             setHistory([]);
             localStorage.removeItem('medsimula_history');
          }}
        />;
      case 'SETTINGS':
        return <Settings 
          settings={settings} 
          onUpdate={updateSettings} 
          onBack={() => setView('HOME')}
        />;
      default:
        return <Home onStartExam={() => setView('SUBJECT_SELECT')} onHistory={() => setView('HISTORY')} onSettings={() => setView('SETTINGS')} />;
    }
  };

  return (
    <div className={settings.darkMode ? 'dark' : ''}>
      <Layout darkMode={settings.darkMode}>
        {renderView()}
      </Layout>
      
      {/* Botón Flotante del Chatbot */}
      {view !== 'EXAM' && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-xl flex items-center justify-center text-2xl transition-transform hover:scale-110 active:scale-95 z-40"
          title="Consultar al Tutor IA"
        >
          🩺
        </button>
      )}

      <ChatAssistant 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />
    </div>
  );
};

export default App;
