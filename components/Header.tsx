
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="g1-bg-red text-white sticky top-0 z-50 shadow-md">
      <div className="container mx-auto max-w-7xl px-4 flex items-center justify-between h-16">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="flex flex-col gap-1 w-6">
              <span className="h-0.5 bg-white w-full"></span>
              <span className="h-0.5 bg-white w-full"></span>
              <span className="h-0.5 bg-white w-full"></span>
            </div>
            <span className="font-bold uppercase text-sm hidden md:inline">MENU</span>
          </div>
          <h1 className="text-4xl font-black tracking-tighter leading-none cursor-pointer">g1</h1>
        </div>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold uppercase">
          <a href="#" className="hover:opacity-80 transition-opacity">Sergipe</a>
          <a href="#" className="hover:opacity-80 transition-opacity">Política</a>
          <a href="#" className="hover:opacity-80 transition-opacity">Economia</a>
          <a href="#" className="hover:opacity-80 transition-opacity">Saúde</a>
          <a href="#" className="hover:opacity-80 transition-opacity">Tecnologia</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-red-800 rounded px-3 py-1 text-xs">
            <span className="opacity-70 mr-1">BUSCAR</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
          <button className="bg-white text-[#C4170C] font-bold px-4 py-1 rounded text-sm hover:bg-gray-100">
            ASSINE JÁ
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
