import { useState } from 'react';
import { Sparkles, Check, Heart } from 'lucide-react';

export default function FlowerBouquet() {
  const flowerTypes = [
    { name: 'Rosas Roxas', emoji: '🌹', desc: 'Amor eterno e paixão profunda' },
    { name: 'Lavanda', emoji: '🌿', desc: 'Paz, serenidade e devoção' },
    { name: 'Orquídeas', emoji: '🌸', desc: 'Beleza rara e força delicada' },
    { name: 'Violetas', emoji: '🌺', desc: 'Fidelidade e afeto verdadeiro' },
    { name: 'Lírios Roxos', emoji: '🪻', desc: 'Prosperidade e admiração' },
  ];

  const [selectedFlowers, setSelectedFlowers] = useState<string[]>([]);
  const [bouquetCreated, setBouquetCreated] = useState(false);
  const [cardMessage, setCardMessage] = useState('');

  const toggleFlower = (name: string) => {
    if (selectedFlowers.includes(name)) {
      setSelectedFlowers(selectedFlowers.filter(f => f !== name));
    } else {
      setSelectedFlowers([...selectedFlowers, name]);
    }
  };

  const generateBouquet = () => {
    if (selectedFlowers.length === 0) return;
    setBouquetCreated(true);
    setCardMessage(`Este lindo buquê de ${selectedFlowers.join(', ')} foi colhido e preparado com todo o amor do mundo para a pessoa mais especial da minha vida. Que os seus 20 anos sejam tão vibrantes, cheirosos e deslumbrantes quanto essas flores. Feliz Aniversário, meu amor!`);
  };

  const resetBouquet = () => {
    setBouquetCreated(false);
    setSelectedFlowers([]);
    setCardMessage('');
  };

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto text-center">
      <h2 className="font-dancing text-4xl md:text-5xl text-purple-200 mb-4">Crie o seu Buquê Perfeito</h2>
      <p className="font-sans-jakarta text-purple-300 max-w-lg mx-auto mb-8 text-sm">
        Monte o seu arranjo de flores preferido para este dia tão especial. Cada flor carrega um significado único para nós.
      </p>

      {!bouquetCreated ? (
        <div className="bg-purple-900/30 backdrop-blur-md border border-purple-400/20 rounded-3xl p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            {flowerTypes.map((flower) => {
              const isSelected = selectedFlowers.includes(flower.name);
              return (
                <div
                  key={flower.name}
                  onClick={() => toggleFlower(flower.name)}
                  className={`cursor-pointer rounded-2xl p-4 border transition-all flex flex-col items-center justify-center relative overflow-hidden ${isSelected ? 'bg-purple-500/20 border-purple-300 text-purple-100 scale-105 shadow-lg' : 'bg-purple-950/40 border-purple-500/10 text-purple-300 hover:border-purple-400/30'}`}
                >
                  <span className="text-4xl mb-2">{flower.emoji}</span>
                  <h4 className="font-playfair text-sm font-semibold mb-1">{flower.name}</h4>
                  <p className="text-[10px] text-purple-300/70">{flower.desc}</p>
                  {isSelected && (
                    <span className="absolute top-2 right-2 text-purple-200"><Check className="w-4 h-4" /></span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button
              onClick={generateBouquet}
              disabled={selectedFlowers.length === 0}
              className={`px-8 py-3 rounded-full font-medium shadow-lg transition-all active:scale-95 text-sm flex items-center gap-2 mx-auto ${selectedFlowers.length > 0 ? 'bg-purple-500 hover:bg-purple-600 text-white cursor-pointer' : 'bg-purple-800/40 text-purple-400 cursor-not-allowed'}`}
            >
              <Heart className="w-5 h-5" /> Montar meu Buquê
            </button>
            <p className="text-xs text-purple-400 mt-2">Escolha uma ou mais flores para começar.</p>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-purple-900/60 to-purple-950/80 backdrop-blur-xl border border-purple-400/30 rounded-3xl p-8 max-w-2xl mx-auto shadow-2xl relative animate-scale-up">
          <span className="text-6xl block mb-4">💐</span>
          <div className="inline-flex items-center gap-1 bg-purple-500/20 border border-purple-300/30 text-purple-200 px-3 py-1 rounded-full text-xs font-medium mb-6">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span>Buquê Entregue com Amor</span>
          </div>

          <div className="border border-purple-400/20 bg-white/5 backdrop-blur-xl rounded-2xl p-6 mb-6">
            <p className="font-dancing text-xl md:text-2xl text-purple-100 font-medium italic leading-relaxed">
              "{cardMessage}"
            </p>
          </div>

          <button
            onClick={resetBouquet}
            className="text-purple-300 hover:text-purple-200 transition-colors text-xs font-medium underline"
          >
            Fazer outro Buquê
          </button>
        </div>
      )}
    </div>
  );
}