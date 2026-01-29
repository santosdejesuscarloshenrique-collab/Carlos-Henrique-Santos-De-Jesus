
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a1a1a] text-gray-400 py-12">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          <div className="flex flex-col gap-4">
             <h2 className="text-white text-3xl font-black">g1</h2>
             <p className="text-xs max-w-xs">O portal de notícias da Globo com tudo o que acontece em Sergipe e no Brasil.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
            <div className="flex flex-col gap-2">
              <h4 className="text-white font-bold mb-2">Editorias</h4>
              <a href="#" className="hover:text-white transition-colors">Agro</a>
              <a href="#" className="hover:text-white transition-colors">Bem Estar</a>
              <a href="#" className="hover:text-white transition-colors">Carros</a>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="text-white font-bold mb-2">Regional</h4>
              <a href="#" className="hover:text-white transition-colors">Sergipe</a>
              <a href="#" className="hover:text-white transition-colors">Aracaju</a>
              <a href="#" className="hover:text-white transition-colors">Malhador</a>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="text-white font-bold mb-2">Suporte</h4>
              <a href="#" className="hover:text-white transition-colors">Anuncie</a>
              <a href="#" className="hover:text-white transition-colors">Fale Conosco</a>
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© Copyright 2000-2026 Globo Comunicação e Participações S.A.</p>
          <div className="flex gap-4">
             <span>Inspirado visualmente pelo g1</span>
             <span>|</span>
             <span>Desenvolvido para fins demonstrativos</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
