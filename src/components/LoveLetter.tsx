import { useState } from 'react';
import { Mail, Heart, Sparkles, BookOpen } from 'lucide-react';

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [revealedParagraphs, setRevealedParagraphs] = useState<number[]>([]);

  const paragraphs = [
    "Hoje é um dos dias mais lindos do ano, pois marca a chegada da mulher mais linda desse mundo.",
    "Olhar para você e ver a mulher incrível que está se tornando me enche de um orgulho que mal cabe no peito. Você é forte, generosa, inteligente e dona de uma luz que contagia qualquer ambiente por onde passa. Principalmente o meu!",
    "Agradeço a Deus por cada segundo ao seu lado, para compartilhar risadas, superar desafios e sonhar com o nosso futuro juntos. O meu amor por você cresce a cada amanhecer.",
    "Que Deus continue guiando a sua vida meu bem, e te cubrindo com benção inimagináveis!",
    "Que ele te de muita sabedoria, paz e prosperidade! ",
    "E também te de MUITA paciência comigo KKK.",
    "Você merece muito mais do que eu poderia te dar, não vou conseguir te presentear como gostaria, e nem te dar a melhor festa como deveria...",
    "Mas seus proximos aniversarios serão bem melhores, eu prometo. Quando isso tudo passar vamos comemorar do jeito que você merece. Eu te amo no agora e no futuro, que com certeza eu estarei lá, segurando a sua mão e sorrindo ao seu lado, porque o que mais quero é te ver feliz minha gata!",
    "Que seu dia seja maravilho igual você é pra mim! Estarei sempre aqui para segurar a sua mão, aplaudir as suas vitórias e conquistas (minha futura pscicóloga), e te amar com toda a força do meu coração. Feliz aniversário minha neném eu te amo, daqui até a eternidade! 💜"
 
  ];

  const revealNext = (index: number) => {
    if (!revealedParagraphs.includes(index)) {
      setRevealedParagraphs([...revealedParagraphs, index]);
    }
  };

  const revealAll = () => {
    setRevealedParagraphs(paragraphs.map((_, i) => i));
  };

  return (
    <div className="py-12 px-4 max-w-2xl mx-auto text-center">
      <h2 className="font-dancing text-4xl md:text-5xl text-purple-200 mb-6">Uma Carta de Amor</h2>

      {!isOpen ? (
        <div
          onClick={() => setIsOpen(true)}
          className="bg-purple-900/40 backdrop-blur-md border border-purple-400/30 rounded-3xl p-12 cursor-pointer hover:bg-purple-800/40 transition-all group relative overflow-hidden shadow-2xl animate-pulse"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 to-fuchsia-500" />
          <div className="flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-purple-500/20 text-purple-200 rounded-full flex items-center justify-center mb-6 border border-purple-400/20 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8" />
            </div>
            <p className="font-playfair text-2xl text-purple-100 font-medium mb-2">Você recebeu uma carta</p>
            <div className='flex-col'>
            <p className="font-sans-jakarta text-xs text-purple-300">De: Seu Marido
            </p>
            <p className="font-sans-jakarta text-xs text-purple-300">Para: Minha Esposinha</p>
              
            </div>
            <span className="mt-8 text-xs bg-purple-500/20 px-4 py-2 rounded-full border border-purple-400/20 text-purple-300 font-medium group-hover:bg-purple-500/40">Clique para Abrir</span>
          </div>
        </div>
      ) : (
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl relative text-left">
          <div className="absolute top-4 right-4 text-purple-200/40"><Sparkles className="w-6 h-6" /></div>

          <div className="border-b border-purple-400/10 pb-4 mb-6 flex items-center gap-2 text-purple-300">
            <BookOpen className="w-4 h-4" />
            <span className="text-xs font-sans-jakarta font-medium uppercase tracking-wider">Leia cada palavra com carinho</span>
          </div>

          <div className="space-y-6 font-sans-jakarta text-purple-100 text-sm md:text-base leading-relaxed">
            {paragraphs.map((para, index) => {
              const isRevealed = revealedParagraphs.includes(index);
              return (
                <div key={index} className="relative group">
                  {isRevealed ? (
                    <p className="animate-fade-in">{para}</p>
                  ) : (
                    <button
                      onClick={() => revealNext(index)}
                      className="w-full text-left py-3 px-4 bg-purple-900/40 border border-purple-500/30 text-purple-200/60 rounded-xl hover:bg-purple-800/50 hover:text-purple-200 flex items-center justify-between text-xs font-medium transition-all group-hover:border-purple-400"
                    >
                      <span>Revelar o próximo parágrafo da carta...</span>
                      <Heart className="w-3.5 h-3.5 fill-purple-400 text-purple-400" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {revealedParagraphs.length < paragraphs.length && (
            <div className="mt-8 text-center">
              <button
                onClick={revealAll}
                className="text-purple-300 hover:text-purple-200 transition-colors text-xs font-medium underline"
              >
                Revelar carta inteira de uma vez
              </button>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-purple-400/10 flex items-center justify-between text-purple-300 text-xs font-dancing italic">
            <span>Para todo o sempre,</span>
            <span className="font-bold text-base text-purple-200">Eu Te Amo 💜</span>
          </div>
        </div>
      )}
    </div>
  );
}