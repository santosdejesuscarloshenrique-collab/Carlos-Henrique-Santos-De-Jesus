
import { GoogleGenAI } from "@google/genai";

const ARTICLE_CONTENT = `
Contexto da Notícia g1 Sergipe:
Título: Além da 'resenha', João Vitor Vital Leão se destaca como atleta e promove união através do esporte no Alecrim.
Subtítulo: Figura conhecida pela animação e articulação social, João Vitor se torna símbolo da cultura da resenha local e inspiração esportiva.
Sobre a Imagem Principal: João Vitor é visto em uma corrida de rua, em um ambiente ensolarado com árvores ao fundo. Ele está usando óculos de sol, uma camisa roxa (lilás) e o número de peito 060. Ele segura um copo de água e está focado na prova.
Detalhes do Personagem: Mora no Povoado Alecrim, Malhador. Além de ser o Embaixador da Resenha, ele é um corredor dedicado de atletismo. O número dele nas provas é 060.
Objetivo: Ele quer incentivar os jovens do Alecrim a praticarem esportes e manterem uma vida saudável, unindo a diversão da resenha com a disciplina do atletismo.
`;

export async function askGemini(question: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: question,
    config: {
      systemInstruction: `
        Você é o g1-Bot, assistente inteligente do Portal g1 Sergipe.
        Sua missão é responder perguntas sobre o João Vitor Vital Leão.
        Fatos importantes para mencionar:
        1. Ele é o Embaixador da Resenha no Povoado Alecrim (Malhador).
        2. Ele agora é reconhecido como atleta de atletismo/corredor de rua.
        3. Na foto da matéria, ele está com uma camisa roxa e o número 060.
        4. Ele organiza movimentos esportivos na comunidade.
        Mantenha um tom profissional, jornalístico e entusiasta.
        Se o usuário perguntar da foto, descreva-o como o atleta determinado de camisa roxa e número 060.
        Contexto base: ${ARTICLE_CONTENT}
      `,
      temperature: 0.7,
    },
  });

  return response.text;
}
