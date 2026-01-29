
import React, { useState, useRef } from 'react';

const Article: React.FC = () => {
  // Estado para permitir a troca manual da imagem
  const [imageSrc, setImageSrc] = useState("https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?q=80&w=2000&auto=format&fit=crop");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImageSrc(imageUrl);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white rounded shadow-sm overflow-hidden mb-8 border border-gray-100">
      <div className="p-6 md:p-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="g1-red font-bold text-xs uppercase tracking-wider border-b-2 g1-border-red">Sergipe / Malhador</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6 tracking-tight text-gray-900">
          Além da 'resenha', João Vitor Vital Leão se destaca como atleta e promove união através do esporte no Alecrim
        </h2>

        <p className="text-xl text-gray-600 mb-8 leading-relaxed font-light">
          Figura central do Povoado Alecrim, João Vitor utiliza maratonas e corridas de rua para fortalecer laços comunitários e incentivar vida saudável.
        </p>

        <div className="border-t border-b border-gray-100 py-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-sm text-gray-500">
            Por <span className="font-bold text-gray-900">Pindó Da Saúde</span>, g1 Sergipe
            <div className="mt-1">05/05/2026 10h00  •  Atualizado há 1 hora</div>
          </div>
          <div className="flex gap-4">
            <button className="p-2 bg-blue-600 text-white rounded-full hover:scale-110 transition-transform shadow-md">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/></svg>
            </button>
            <button className="p-2 bg-green-500 text-white rounded-full hover:scale-110 transition-transform shadow-md">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.06 3.973l-1.127 4.113 4.204-1.102a7.93 7.93 0 0 0 3.79.962h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg>
            </button>
          </div>
        </div>

        <figure className="mb-10 group cursor-pointer relative">
          <div className="overflow-hidden rounded-xl shadow-2xl border border-gray-100 relative">
            <img 
              src={imageSrc} 
              alt="João Vitor Vital Leão" 
              className="w-full h-auto max-h-[800px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Botão para Alterar Foto */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
              <button 
                onClick={triggerFileInput}
                className="bg-white text-gray-900 px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 hover:bg-gray-100 transition-all transform hover:scale-110"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
                ALTERAR FOTO DA MATÉRIA
              </button>
            </div>

            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageChange}
            />

            <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-1 rounded-full font-bold text-sm shadow-lg pointer-events-none">
              EXCLUSIVO
            </div>
          </div>
          <figcaption className="text-xs text-gray-500 mt-4 leading-relaxed italic border-l-4 g1-border-red pl-4">
            <strong>FOCO E DETERMINAÇÃO:</strong> João Vitor Vital Leão em registro oficial. O jovem embaixador mostra que a "resenha" também tem lugar no esporte e na vida ativa da comunidade (Foto: Arquivo Pessoal)
          </figcaption>
        </figure>

        <div className="prose prose-lg max-w-none text-gray-800 space-y-6">
          <p className="text-xl leading-relaxed">
            O Povoado Alecrim, em Malhador, ganhou um novo fôlego. Além de ser o aclamado 
            <strong> embaixador da resenha</strong>, João Vitor Vital Leão tem se tornado um exemplo de disciplina e liderança comunitária. 
          </p>

          <p className="text-xl leading-relaxed">
            A imagem principal, que pode ser personalizada nesta página, captura a essência do jovem em seus momentos de maior destaque. Seja nas pistas de atletismo ou nos encontros sociais do Alecrim, João Vitor é a face da nova geração sergipana que une tradição e modernidade.
          </p>

          <blockquote className="border-l-4 g1-border-red pl-6 py-4 my-10 italic text-gray-700 text-2xl bg-gray-50 rounded-r shadow-sm">
            “João Vitor não corre apenas por ele, corre pelo Alecrim. Ele é o nosso embaixador em todas as pistas e em todos os corações da nossa gente.”
            <footer className="text-sm font-bold text-gray-900 mt-3">— Morador do Povoado Alecrim</footer>
          </blockquote>

          <p className="text-xl leading-relaxed">
            A expectativa é que, em breve, o Alecrim sedie sua própria corrida oficial, organizada pelo seu maior articulador, consolidando de vez o povoado como um polo de esporte e convivência no Agreste.
          </p>
        </div>

        <div className="mt-16 pt-10 border-t border-gray-100">
           <h4 className="font-bold text-xl mb-6 text-gray-900 uppercase tracking-tighter">Notícias Relacionadas</h4>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="flex gap-4 group cursor-pointer">
                <div className="w-24 h-24 shrink-0 overflow-hidden rounded-lg shadow-sm">
                  <img src="https://picsum.photos/seed/run1/200" className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="Corrida" />
                </div>
                <div>
                  <h5 className="font-bold group-hover:text-red-600 text-sm leading-tight mb-2">Inscrições abertas para a 1ª Corrida da Resenha no Povoado Alecrim</h5>
                  <span className="text-xs text-gray-400 font-bold uppercase">Esportes</span>
                </div>
             </div>
             <div className="flex gap-4 group cursor-pointer">
                <div className="w-24 h-24 shrink-0 overflow-hidden rounded-lg shadow-sm">
                  <img src="https://picsum.photos/seed/run2/200" className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="Atleta" />
                </div>
                <div>
                  <h5 className="font-bold group-hover:text-red-600 text-sm leading-tight mb-2">Conheça a dieta dos campeões do agreste sergipano</h5>
                  <span className="text-xs text-gray-400 font-bold uppercase">Saúde</span>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Article;
