import { useState } from 'react';
import { Sparkles, Check, Heart, RefreshCcw, WandSparkles } from 'lucide-react';

interface FlowerType {
  name: string;
  emoji: string;
  desc: string;
  meaning: string;
}

interface WrapStyle {
  id: string;
  name: string;
  desc: string;
  classes: string;
}

const flowerTypes: FlowerType[] = [
  { name: 'Rosas Roxas', emoji: '🌹', desc: 'Paixão intensa e admiração profunda', meaning: 'um amor que continua florescendo em nós' },
  { name: 'Lavanda', emoji: '🌿', desc: 'Calma, carinho e leveza', meaning: 'paz para os dias e aconchego para o meu coração' },
  { name: 'Orquídeas', emoji: '🌸', desc: 'Elegância rara e delicadeza', meaning: 'a beleza inconparável' },
  { name: 'Violetas', emoji: '🌺', desc: 'Fidelidade e afeto sincero', meaning: 'companheirismo doce em cada etapa da nossa história' },
  { name: 'Lírios Roxos', emoji: '🪻', desc: 'Encanto, prosperidade e admiração', meaning: 'o desejo de um novo ciclo lindo e iluminado' },
];

const wrapStyles: WrapStyle[] = [
  {
    id: 'moonlight',
    name: 'Laço de Luar',
    desc: 'Romântico e delicado, com brilho suave.',
    classes: 'from-fuchsia-400/25 via-purple-400/15 to-white/10 border-fuchsia-300/30',
  },
  {
    id: 'royal',
    name: 'Veludo Real',
    desc: 'Mais intenso, romantico e sofisticado.',
    classes: 'from-purple-500/30 via-violet-500/20 to-fuchsia-500/10 border-purple-300/35',
  },
  {
    id: 'dream',
    name: 'Sonho Lavanda',
    desc: 'Leve, doce e cheio de ternura.',
    classes: 'from-violet-300/25 via-purple-300/15 to-sky-200/10 border-violet-200/30',
  },
];

const bouquetOffsets = [
  { left: '24%', bottom: '30%', rotate: '-16deg', stemHeight: '56px' },
  { left: '39%', bottom: '38%', rotate: '-8deg', stemHeight: '68px' },
  { left: '50%', bottom: '44%', rotate: '0deg', stemHeight: '78px' },
  { left: '61%', bottom: '38%', rotate: '8deg', stemHeight: '68px' },
  { left: '76%', bottom: '30%', rotate: '16deg', stemHeight: '56px' },
];

export default function FlowerBouquet() {
  const [selectedFlowers, setSelectedFlowers] = useState<string[]>([]);
  const [selectedWrap, setSelectedWrap] = useState(wrapStyles[0].id);
  const [bouquetCreated, setBouquetCreated] = useState(false);
  const [cardMessage, setCardMessage] = useState('');

  const selectedFlowerData = flowerTypes.filter((flower) => selectedFlowers.includes(flower.name));
  const activeWrap = wrapStyles.find((wrap) => wrap.id === selectedWrap) ?? wrapStyles[0];

  const renderBouquetPreview = (animated: boolean) => (
    <div
      className={`relative mx-auto mb-6 flex h-72 max-w-[290px] items-end justify-center rounded-[2rem] border bg-gradient-to-b ${activeWrap.classes} overflow-hidden`}
    >
      <div className="absolute inset-x-8 bottom-8 h-16 rounded-full bg-purple-950/35 blur-2xl" />

      {selectedFlowerData.length > 0 ? (
        <>
          <div className="absolute bottom-[3.8rem] left-1/2 h-24 w-28 -translate-x-1/2 rounded-full bg-fuchsia-300/10 blur-2xl" />

          {selectedFlowerData.map((flower, index) => {
            const offset = bouquetOffsets[index % bouquetOffsets.length];

            return (
              <div
                key={flower.name}
                className={`absolute text-5xl md:text-6xl drop-shadow-lg ${animated ? 'animate-bouquet-bloom' : ''}`}
                style={{
                  left: offset.left,
                  bottom: offset.bottom,
                  transform: `translateX(-50%) rotate(${offset.rotate})`,
                  animationDelay: animated ? `${index * 180}ms` : undefined,
                }}
              >
                <div className="flex flex-col items-center">
                  <span>{flower.emoji}</span>
                  <span
                    className="mt-[-8px] w-[2px] rounded-full bg-gradient-to-b from-green-200/95 via-green-300/85 to-green-600/80"
                    style={{ height: offset.stemHeight }}
                  />
                </div>
              </div>
            );
          })}

          <div className="absolute bottom-8 left-1/2 h-24 w-28 -translate-x-1/2 rounded-b-[2.5rem] rounded-t-[1rem] bg-gradient-to-b from-purple-50/85 via-purple-100/55 to-purple-200/20 shadow-[0_18px_50px_rgba(15,23,42,0.28)]" />
          <div className="absolute bottom-10 left-1/2 h-6 w-36 -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-300/40 via-purple-200/80 to-fuchsia-300/40 blur-[0.5px]" />
          <div className="absolute bottom-[3.7rem] left-1/2 h-5 w-10 -translate-x-1/2 rounded-full border border-white/20 bg-fuchsia-400/35" />
        </>
      ) : (
        <div className="px-6 text-center text-purple-100/70">
          <Heart className="w-10 h-10 mx-auto mb-3 text-purple-200/80" />
          <p className="font-playfair text-lg mb-2">Seu arranjo vai nascer aqui</p>
          <p className="text-sm leading-relaxed text-purple-200/70">Escolha as flores e o laço para ver uma prévia romântica do buquê tomando forma.</p>
        </div>
      )}
    </div>
  );

  const toggleFlower = (name: string) => {
    if (selectedFlowers.includes(name)) {
      setSelectedFlowers(selectedFlowers.filter((flower) => flower !== name));
      return;
    }

    setSelectedFlowers([...selectedFlowers, name]);
  };

  const generateBouquet = () => {
    if (selectedFlowerData.length === 0) return;

    const flowerNames = selectedFlowerData.map((flower) => flower.name).join(', ');
    const flowerMeanings = selectedFlowerData.map((flower) => flower.meaning).join(', ');

    setBouquetCreated(true);
    setCardMessage(
      `Hoje eu montei um buquê com ${flowerNames}, envolvido no estilo ${activeWrap.name.toLowerCase()}, para representar ${flowerMeanings}. Que os seus 20 anos sejam tão bonitos quanto o seu sorriso e tão inesquecíveis quanto a nossa história.`,
    );
  };

  const resetBouquet = () => {
    setBouquetCreated(false);
    setSelectedFlowers([]);
    setSelectedWrap(wrapStyles[0].id);
    setCardMessage('');
  };

  return (
    <div className="py-12 px-4 max-w-5xl mx-auto text-center">
      <h2 className="font-dancing text-4xl md:text-5xl text-purple-200 mb-4">Monte um Buquê Só Seu</h2>
      <p className="font-sans text-purple-300 max-w-2xl mx-auto mb-8 text-sm leading-relaxed">
        Não tenho dinheiro para comprar flores de verdade, mas montei um buquê virtual pode ser? KKKK<br/>Escolha as flores e o laço para criar um arranjo único, feito especialmente para você.
      </p>

      {!bouquetCreated ? (
        <div className="bg-purple-900/30 backdrop-blur-md border border-purple-400/20 rounded-[2rem] p-6 md:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-x-10 top-0 h-24 bg-gradient-to-b from-fuchsia-400/10 to-transparent blur-2xl pointer-events-none" />

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-start">
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {flowerTypes.map((flower) => {
                  const isSelected = selectedFlowers.includes(flower.name);

                  return (
                    <button
                      key={flower.name}
                      type="button"
                      onClick={() => toggleFlower(flower.name)}
                      className={`cursor-pointer rounded-3xl p-5 border transition-all text-left relative overflow-hidden group ${
                        isSelected
                          ? 'bg-purple-500/20 border-purple-300 text-purple-100 scale-[1.02] shadow-lg shadow-purple-950/40'
                          : 'bg-purple-950/40 border-purple-500/10 text-purple-300 hover:border-purple-400/30 hover:bg-purple-900/30'
                      }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/6 via-transparent to-transparent opacity-70" />
                      <div className="relative flex items-start justify-between gap-3">
                        <span className="text-4xl leading-none">{flower.emoji}</span>
                        {isSelected && (
                          <span className="rounded-full bg-white/10 p-1 text-purple-100 border border-white/15">
                            <Check className="w-4 h-4" />
                          </span>
                        )}
                      </div>
                      <div className="relative mt-4">
                        <h4 className="font-playfair text-lg font-semibold mb-1">{flower.name}</h4>
                        <p className="text-xs text-purple-200/80 leading-relaxed">{flower.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {wrapStyles.map((wrap) => {
                  const isActive = wrap.id === selectedWrap;

                  return (
                    <button
                      key={wrap.id}
                      type="button"
                      onClick={() => setSelectedWrap(wrap.id)}
                      className={`rounded-3xl border p-4 text-left transition-all bg-gradient-to-br ${wrap.classes} ${
                        isActive ? 'scale-[1.02] shadow-lg shadow-purple-950/40' : 'opacity-85 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <span className="font-playfair text-base text-white">{wrap.name}</span>
                        {isActive ? <Sparkles className="w-4 h-4 text-yellow-200" /> : null}
                      </div>
                      <p className="text-xs text-purple-100/80 leading-relaxed">{wrap.desc}</p>
                    </button>
                  );
                })}
              </div>

            </div>

            <div className="rounded-[2rem] border border-purple-300/20 bg-white/5 backdrop-blur-xl p-6 sticky top-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-purple-400/10 px-3 py-1 text-xs text-purple-100 mb-5">
                <WandSparkles className="w-4 h-4 text-yellow-200" />
                <span>Prévia do Buquê</span>
              </div>

              {renderBouquetPreview(false)}

              <div className="space-y-4 text-left">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-purple-300/80 mb-2">Seleção atual</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedFlowerData.length > 0 ? (
                      selectedFlowerData.map((flower) => (
                        <span key={flower.name} className="rounded-full border border-purple-300/20 bg-purple-400/10 px-3 py-1 text-xs text-purple-100">
                          {flower.emoji} {flower.name}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-purple-200/60">Nenhuma flor escolhida ainda.</span>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-purple-300/80 mb-2">Atmosfera</p>
                  <p className="text-sm text-purple-100/85 leading-relaxed">
                    {selectedFlowerData.length > 0
                      ? `Um buquê ${selectedFlowerData.length >= 4 ? 'marcante e cinematográfico' : 'delicado e cheio de intenção'}, embrulhado em ${activeWrap.name.toLowerCase()} para celebrar um amor feito de detalhes.`
                      : 'Escolha pelo menos uma flor para revelar a personalidade do arranjo.'}
                  </p>
                </div>
              </div>

              <button
                onClick={generateBouquet}
                disabled={selectedFlowerData.length === 0}
                className={`mt-6 w-full px-8 py-3 rounded-full font-medium shadow-lg transition-all active:scale-95 text-sm flex items-center justify-center gap-2 ${
                  selectedFlowerData.length > 0
                    ? 'bg-purple-500 hover:bg-purple-600 text-white cursor-pointer'
                    : 'bg-purple-800/40 text-purple-400 cursor-not-allowed'
                }`}
              >
                <Heart className="w-5 h-5" /> Montar meu Buquê
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-purple-900/60 to-purple-950/80 backdrop-blur-xl border border-purple-400/30 rounded-[2rem] p-8 max-w-3xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="absolute -top-10 left-1/2 h-24 w-48 -translate-x-1/2 rounded-full bg-fuchsia-400/15 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-8 top-10 h-24 w-24 rounded-full bg-fuchsia-300/20 blur-2xl animate-bouquet-glow" />
            <div className="absolute right-10 top-16 h-20 w-20 rounded-full bg-purple-200/15 blur-2xl animate-bouquet-glow" style={{ animationDelay: '240ms' }} />
            <div className="absolute left-1/2 top-6 h-32 w-32 -translate-x-1/2 rounded-full bg-white/10 blur-3xl animate-bouquet-glow" style={{ animationDelay: '120ms' }} />
            <Sparkles className="absolute left-10 top-12 w-5 h-5 text-yellow-200/90 animate-star-twinkle" />
            <Sparkles className="absolute right-12 top-14 w-4 h-4 text-fuchsia-200/90 animate-star-twinkle" style={{ animationDelay: '300ms' }} />
            <Sparkles className="absolute left-1/2 top-8 w-6 h-6 -translate-x-1/2 text-white/90 animate-star-twinkle" style={{ animationDelay: '500ms' }} />
          </div>
          <div className="inline-flex items-center gap-1 bg-purple-500/20 border border-purple-300/30 text-purple-200 px-3 py-1 rounded-full text-xs font-medium mb-6">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span>Buquê Entregue com Amor</span>
          </div>

          {renderBouquetPreview(true)}

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {selectedFlowerData.map((flower) => (
              <span key={flower.name} className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs text-purple-100">
                {flower.emoji} {flower.name}
              </span>
            ))}
            <span className="rounded-full border border-fuchsia-300/20 bg-fuchsia-400/10 px-3 py-1 text-xs text-fuchsia-100">
              {activeWrap.name}
            </span>
          </div>

          <div className="border border-purple-400/20 bg-white/5 backdrop-blur-xl rounded-3xl p-6 mb-6">
            <p className="font-semibold text-xl md:text-2xl text-purple-100 font-medium italic leading-relaxed">
              &quot;{cardMessage}&quot;
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button
              onClick={resetBouquet}
              className="inline-flex items-center gap-2 text-purple-200 hover:text-white transition-colors text-sm font-medium rounded-full border border-white/10 bg-white/5 px-5 py-3"
            >
              <RefreshCcw className="w-4 h-4" /> Fazer outro Buquê
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
