import React, { useState } from 'react';
import { GraduationCap, BookOpen, PenTool, Sparkles } from 'lucide-react';
import { lessons, questions } from './data';
import { LessonSection } from './components/LessonSection';
import { QuizSection } from './components/QuizSection';

const App = () => {
  const [activeTab, setActiveTab] = useState<'learn' | 'practice'>('learn');

  // Group questions by section
  const groupedQuestions = questions.reduce((acc, q) => {
    if (!acc[q.section]) acc[q.section] = [];
    acc[q.section].push(q);
    return acc;
  }, {} as Record<string, typeof questions>);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      {/* Hero Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 bg-opacity-80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-blue-200 shadow-lg">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 leading-tight">English Master</h1>
              <p className="text-xs text-slate-500 font-medium">Grammar & Pronunciation</p>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex p-1 bg-slate-100 rounded-full">
            <button 
              onClick={() => setActiveTab('learn')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === 'learn' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Key Lessons
            </button>
            <button 
              onClick={() => setActiveTab('practice')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === 'practice' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Practice Exercises
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Tab Bar (Bottom) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-3 z-50 flex justify-around">
        <button 
          onClick={() => setActiveTab('learn')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'learn' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          <BookOpen size={24} />
          <span className="text-[10px] font-bold uppercase">Lessons</span>
        </button>
        <button 
          onClick={() => setActiveTab('practice')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'practice' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          <PenTool size={24} />
          <span className="text-[10px] font-bold uppercase">Practice</span>
        </button>
      </div>

      {/* Content Area */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'learn' ? (
          <div className="animate-fade-in">
            <div className="mb-8 text-center">
               <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles size={12} /> Study Guide
               </span>
               <h2 className="text-3xl font-bold text-slate-900">Core Knowledge</h2>
               <p className="mt-2 text-slate-600 max-w-lg mx-auto">Master the essential rules of pronunciation, grammar, and vocabulary before taking the quiz.</p>
            </div>
            
            {lessons.map(lesson => (
              <LessonSection key={lesson.id} data={lesson} />
            ))}

            <div className="mt-12 p-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl text-center text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Ready to test your knowledge?</h3>
              <p className="mb-8 text-indigo-100">We have 50 practice questions waiting for you.</p>
              <button 
                onClick={() => {
                    setActiveTab('practice');
                    window.scrollTo(0,0);
                }}
                className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg"
              >
                Start Exercises
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in space-y-12">
             <div className="mb-8 text-center">
               <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-bold uppercase tracking-wider mb-3">
                <PenTool size={12} /> Assessment
               </span>
               <h2 className="text-3xl font-bold text-slate-900">Practice Exercises</h2>
               <p className="mt-2 text-slate-600">50 questions covering all topics. Results and explanations are shown after submission.</p>
            </div>

            {Object.entries(groupedQuestions).map(([section, qs]) => (
              <QuizSection key={section} title={section} questions={qs} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;