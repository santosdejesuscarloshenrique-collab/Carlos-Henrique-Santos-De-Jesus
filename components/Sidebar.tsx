
import React from 'react';

interface SidebarProps {
  onOpenAI: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onOpenAI }) => {
  return (
    <div className="space-y-8">
      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-sm border-t-4 g1-border-red overflow-hidden transition-all hover:shadow-lg border border-gray-100">
        <div className="p-5">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-purple-100 overflow-hidden border-4 border-white shadow-xl ring-2 ring-purple-50 shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?q=80&w=200&auto=format&fit=crop" 
                alt="João Vitor Atleta" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-black text-gray-900 leading-none text-xl tracking-tighter">João Vitor</h3>
              <p className="text-[10px] text-purple-700 mt-2 uppercase font-black tracking-widest bg-purple-50 px-2 py-1 rounded inline-block">Atleta do Alecrim</p>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-gray-50 py-2">
              <span className="text-gray-400 font-medium">Hobby:</span>
              <span className="font-bold text-gray-800">Atletismo / Corrida</span>
            </div>
            <div className="flex justify-between border-b border-gray-50 py-2">
              <span className="text-gray-400 font-medium">Número:</span>
              <span className="font-extrabold text-red-600">060</span>
            </div>
            <div className="flex justify-between border-b border-gray-50 py-2">
              <span className="text-gray-400 font-medium">Status:</span>
              <span className="font-bold text-gray-800">Embaixador da Resenha</span>
            </div>
          </div>
          <div className="mt-6 p-3 bg-gray-50 rounded-lg">
            <p className="text-[11px] text-gray-500 text-center font-bold uppercase tracking-widest italic leading-tight">
              "Treino forte, resenha garantida!"
            </p>
          </div>
        </div>
      </div>

      {/* Weather Widget */}
      <div className="bg-white p-6 rounded shadow-sm border border-gray-50">
        <div className="flex justify-between items-center mb-4 text-[10px] font-black tracking-widest text-gray-300 uppercase">
          <span>MALHADOR</span>
          <span>Agora</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-4xl font-black text-gray-900 tracking-tighter">28°C</div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-700">Ensolarado</span>
            <span className="text-xs text-gray-400 font-medium">Ideal para correr</span>
          </div>
          <div className="ml-auto text-yellow-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
          </div>
        </div>
      </div>

      {/* AI Call to Action */}
      <div className="bg-[#C4170C] p-7 rounded-xl shadow-2xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-2 -mr-2 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
        <h3 className="text-xl font-black mb-3 tracking-tight">Pergunte ao g1 AI</h3>
        <p className="text-xs mb-6 opacity-90 leading-relaxed">Conheça a rotina de treinos e a história do embaixador João Vitor.</p>
        <button 
          onClick={onOpenAI}
          className="w-full bg-white text-[#C4170C] font-black py-3 rounded-lg shadow-xl hover:bg-gray-50 transition-all uppercase text-[10px] tracking-[0.2em]"
        >
          Iniciar Chat
        </button>
      </div>

      {/* Most Read */}
      <div className="bg-white p-6 rounded shadow-sm">
        <h3 className="font-bold text-[10px] uppercase tracking-[0.3em] text-gray-300 mb-8 border-b border-gray-100 pb-2">TOP NOTÍCIAS</h3>
        <div className="space-y-8">
          {[
            { rank: 1, text: "João Vitor: de embaixador da resenha a ícone do atletismo no Alecrim" },
            { rank: 2, text: "Como se preparar para maratonas no agreste sergipano" },
            { rank: 3, text: "Povoado Alecrim anuncia festival esportivo e cultural" },
            { rank: 4, text: "Os melhores lugares para correr em Malhador" }
          ].map((item) => (
            <div key={item.rank} className="flex gap-5 items-start group cursor-pointer">
              <span className="text-4xl font-black text-gray-100 leading-none group-hover:text-red-100 transition-colors">{item.rank}</span>
              <p className="text-sm font-bold group-hover:text-[#C4170C] leading-snug transition-colors">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
