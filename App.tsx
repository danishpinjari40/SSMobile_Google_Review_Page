import React, { useState, useEffect } from 'react';
import { ReviewCard } from './components/ReviewCard';
import { Header } from './components/Header';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check system preference or default to dark/light
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    // h-[100dvh] ensures it fits the screen exactly without browser bar issues
    // overflow-y-auto is a safety fallback for extremely small screens, scrollbar-hide can be added if needed
    <div className="h-[100dvh] w-full flex flex-col relative transition-colors duration-500 bg-slate-50 dark:bg-slate-950 overflow-hidden md:overflow-hidden">
      
      {/* Dynamic Backgrounds */}
      <div className="fixed inset-0 pointer-events-none z-0">
         {/* Light Mode Gradients - Warm Theme */}
         <div className={`absolute inset-0 transition-opacity duration-700 ${isDark ? 'opacity-0' : 'opacity-100'}`}>
            <div className="absolute top-0 left-0 w-full h-full bg-[#fffcfc]"></div>
            <div className="absolute -top-[20%] -left-[10%] w-[80%] h-[80%] bg-red-100/40 rounded-full blur-[100px]"></div>
            <div className="absolute top-[30%] -right-[15%] w-[60%] h-[60%] bg-yellow-100/40 rounded-full blur-[100px]"></div>
            <div className="absolute -bottom-[20%] left-[10%] w-[60%] h-[60%] bg-orange-100/30 rounded-full blur-[100px]"></div>
         </div>

         {/* Dark Mode Gradients - Warm Dark Theme */}
         <div className={`absolute inset-0 transition-opacity duration-700 ${isDark ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute top-0 left-0 w-full h-full bg-slate-950"></div>
            <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-red-900/10 rounded-full blur-[120px]"></div>
            <div className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] bg-yellow-900/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 left-[10%] w-[50%] h-[50%] bg-orange-900/10 rounded-full blur-[120px]"></div>
         </div>
      </div>

      {/* Main Content Wrapper - Flex column to distribute space */}
      {/* Increased padding to p-4 to give more safe area from edges */}
      <div className="relative z-10 w-full h-full flex flex-col p-4 md:p-6 overflow-y-auto md:overflow-hidden">
        <div className="flex-none">
          <Header isDark={isDark} toggleTheme={toggleTheme} />
        </div>
        
        {/* min-h-0 allows the container to shrink if needed, preventing overflow */}
        <main className="flex-1 flex flex-col items-center justify-center min-h-0 w-full max-w-4xl mx-auto py-2">
          <ReviewCard />
        </main>
        
        <footer className="flex-none w-full py-3 md:py-4 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/30 dark:bg-slate-900/30 backdrop-blur-md border border-white/20 dark:border-white/5 shadow-sm transition-transform hover:scale-105 cursor-default group">
             <p className="text-slate-500 dark:text-slate-400 text-[10px] md:text-xs font-medium tracking-wide">
               Made by <span className="text-brand-red group-hover:scale-125 inline-block transition-transform">❣️</span> Danish Pinjari
             </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
