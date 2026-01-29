
import React, { useState } from 'react';
import Header from './components/Header';
import Article from './components/Article';
import Sidebar from './components/Sidebar';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isAiOpen, setIsAiOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 lg:flex lg:gap-8 max-w-7xl">
        {/* Main Content */}
        <div className="lg:w-2/3">
          <Article />
        </div>

        {/* Sidebar */}
        <aside className="lg:w-1/3 mt-8 lg:mt-0">
          <Sidebar onOpenAI={() => setIsAiOpen(true)} />
        </aside>
      </main>

      <Footer />

      {/* Floating AI Assistant Trigger */}
      <button 
        onClick={() => setIsAiOpen(true)}
        className="fixed bottom-6 right-6 bg-[#C4170C] hover:bg-[#a3130a] text-white p-4 rounded-full shadow-2xl transition-all z-40 flex items-center gap-2 group"
      >
        <span className="hidden group-hover:inline transition-opacity duration-300">Pergunte ao g1 AI</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
      </button>

      {/* AI Assistant Overlay */}
      {isAiOpen && (
        <AIAssistant onClose={() => setIsAiOpen(false)} />
      )}
    </div>
  );
}

export default App;
