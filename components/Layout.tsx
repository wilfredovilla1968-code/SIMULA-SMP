
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  darkMode: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, darkMode }) => {
  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg ${darkMode ? 'bg-indigo-600' : 'bg-indigo-700'}`}>
              🩺
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">MedSimula USMP</h1>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Admisión Medicina - Peru</p>
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export default Layout;
