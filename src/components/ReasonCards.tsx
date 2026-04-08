import { useState } from 'react';
import { Sparkles, ChevronRight, ChevronLeft, Gift } from 'lucide-react';

export default function ReasonCards() {
  const reasons = [
    "O seu sorriso ilumina até o meu dia mais sombrio.",
    "A forma como você me olha me faz sentir a pessoa mais especial do mundo.",
    "Seu carinho e paciência transformam qualquer momento difícil em paz.",
    "O seu cheiro que fica grudado no meu casaco depois de um abraço.",
    "A sua risada contagiante que é a minha música favorita no mundo.",
    "O seu jeito de sonhar alto e lutar com tanta garra pelos seus objetivos.",
    "A nossa sintonia que nos faz rir das mesmas bobagens sem dizer uma palavra.",
    "O seu abraço, que é o meu lugar seguro e o meu lar.",
    "A forma carinhosa com que você cuida das pessoas ao seu redor.",
    "O seu cabelo quando acorda bagunçado e fica ainda mais linda.",
    "A sua inteligência e a paixão com que você fala sobre as coisas que ama.",
    "Por me encorajar a ser uma pessoa melhor todos os dias.",
    "As nossas conversas infinitas que vão da bobeira à filosofia profunda.",
    "A sua delicadeza que contrasta com a sua força de leoa.",
    "O jeito como você canta baixinho quando acha que ninguém está ouvindo.",
    "Por você aceitar todas as minhas manias e me amar exatamente como sou.",
    "A sua generosidade e o seu coração gigante e puro.",
    "Por você fazer planos comigo e sonhar com o nosso futuro juntos.",
    "As piadas internas que só nós dois entendemos e achamos graça.",
    "Simplesmente por você existir e escolher caminhar ao meu lado."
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