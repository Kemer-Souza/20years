import { useState } from 'react';
import { Sparkles, ChevronRight, ChevronLeft, Gift } from 'lucide-react';

export default function ReasonCards() {
  const reasons = [
    "Porque o seu sorriso ilumina até o meu dia mais sombrio.",
    "Pela forma que você me olha e me faz sentir a pessoa mais especial do mundo.",
    "Pelo seu cheirinho de nenem KKK.",
    "Pelo seu olhar fofinho.",
    "Pelo seu jeito de sonhar alto e lutar com tanta garra pelos seus objetivos.",
    "Pela nossa sintonia que nos faz rir das mesmas bobagens.",
    "Pelo seu abraço, que é o meu lugar seguro e o meu lar.",
    "Pela forma com que você cuida de mim.",
    "Pelo seu amor com a obra de cristo.",
    "Pela sua inteligência e a paixão com que você fala sobre as coisas que ama.",
    "Por me encorajar a ser uma pessoa melhor todos os dias.",
    "Por me fazer feliz até nos momentos mais tristes.",
    "Pela forma em que você se preocupa com os detalhes em tudo.",
    "Pelo jeito como você canta até fora do tom KKKK (não me mata).",
    "Por você aceitar todas as minhas manias e me amar exatamente como sou.",
    "Pela sua generosidade e o seu coração gigante e puro.",
    "Por você fazer planos comigo e sonhar com o nosso futuro juntos.",
    "Por rir das minhas piadas sem graça KKK.",
    "Simplesmente por você existir e escolher caminhar ao meu lado.",
    "Eu amo cada detalhe em você, e sempre amarei. (Tirando a parte de pegar na orelha OK)",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReason = () => {
    setCurrentIndex((prev) => (prev + 1) % reasons.length);
  };

  const prevReason = () => {
    setCurrentIndex((prev) => (prev - 1 + reasons.length) % reasons.length);
  };

  return (
    <div className="py-12 px-4 max-w-xl mx-auto text-center">
      <div className="inline-flex items-center gap-1 bg-purple-500/10 border border-purple-400/20 text-purple-300 px-3 py-1 rounded-full text-xs font-medium mb-4">
        <Sparkles className="w-4 h-4 text-purple-400" />
        <span>20 Anos, 20 Motivos para te Amar</span>
      </div>

      <h2 className="font-dancing text-4xl md:text-5xl text-purple-200 mb-6">Por que eu Te Amo?</h2>

      <div className="bg-gradient-to-br from-purple-900/60 to-purple-950/80 backdrop-blur-xl border border-purple-400/30 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden min-h-[300px] flex flex-col justify-between">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex justify-between items-center text-purple-400/60 font-sans-jakarta text-xs mb-4">
          <span className="font-medium flex items-center gap-1"><Gift className="w-4 h-4" /> Motivo {currentIndex + 1} de 20</span>
          <span>Amor Eterno</span>
        </div>

        <div className="my-auto">
          <p className="font-playfair text-xl md:text-2xl text-purple-100 font-medium leading-relaxed italic animate-fade-in">
            "{reasons[currentIndex]}"
          </p>
        </div>

        <div className="flex justify-between items-center mt-8 pt-6 border-t border-purple-500/20">
          <button
            onClick={prevReason}
            className="p-3 bg-purple-800/40 rounded-full text-purple-300 hover:bg-purple-700/60 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-1.5">
            {reasons.map((_, index) => (
              <span
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-purple-300 scale-125' : 'bg-purple-700'}`}
              />
            ))}
          </div>

          <button
            onClick={nextReason}
            className="p-3 bg-purple-800/40 rounded-full text-purple-300 hover:bg-purple-700/60 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <p className="text-purple-300/60 text-xs font-sans-jakarta mt-4">
        Clique nas setas para navegar pelos motivos que fazem meu coração bater mais forte por você.
      </p>
    </div>
  );
}