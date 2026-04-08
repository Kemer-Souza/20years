import { useState } from 'react';
import { Heart, Sparkles, ChevronDown, Lock, Star } from 'lucide-react';
import Countdown from './components/Countdown';
import LoveLetter from './components/LoveLetter';
import ReasonCards from './components/ReasonCards';
import MemoryTimeline from './components/MemoryTimeline';
import FlowerBouquet from './components/FlowerBouquet';
import LoveQuiz from './components/LoveQuiz';
import MusicBox from './components/MusicBox';

export default function App() {
  const [unlocked, setUnlocked] = useState(false);

  const floatingHearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${5 + Math.random() * 5}s`,
    size: Math.random() * 20 + 10,
  }));

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center relative overflow-hidden p-4 font-sans-jakarta">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

        <div className="text-center relative z-10 max-w-md w-full bg-purple-900/30 backdrop-blur-xl border border-purple-500/20 rounded-3xl p-8 shadow-2xl">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-500/20 rounded-full mb-6 border border-purple-400/30 animate-bounce">
            <Heart className="w-10 h-10 text-purple-300 fill-purple-400" />
          </div>

          <h1 className="font-dancing text-4xl text-purple-100 font-bold mb-3">Feliz Aniversário, Meu Amor!</h1>
          <p className="text-purple-300 text-sm mb-8 leading-relaxed">
            Preparei uma surpresa muito especial para celebrar o seu dia e a sua chegada aos 20 anos.
          </p>

          <button
            onClick={() => setUnlocked(true)}
            className="w-full bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-600 hover:to-fuchsia-600 text-white font-semibold py-4 rounded-xl shadow-lg shadow-purple-500/30 transition-all active:scale-95 flex items-center justify-center gap-2 group"
          >
            <Lock className="w-4 h-4 text-purple-200 group-hover:rotate-12 transition-transform" />
            <span>Desbloquear Surpresa</span>
          </button>

          <div className="mt-6 flex justify-center gap-1.5 text-purple-400/70 text-xs">
            <Star className="w-3.5 h-3.5 fill-purple-400" />
            <span>Exclusivo para a esposa mais amada do mundo</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-purple-100 relative overflow-hidden font-sans-jakarta">
      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-float opacity-0 text-purple-400/20 select-none"
            style={{
              left: heart.left,
              animationDelay: heart.animationDelay,
              animationDuration: heart.animationDuration,
              fontSize: `${heart.size}px`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <header className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 z-10">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-cover bg-cover bg-center" style={{ backgroundImage: 'url("/images/romantic-bg.jpg")' }} />

        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-1 bg-purple-500/20 border border-purple-400/30 text-purple-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Amanhã você completa 20 anos!</span>
          </span>

          <h1 className="font-dancing text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-200 via-fuchsia-300 to-purple-100 drop-shadow-lg mb-6 leading-tight">
            Para a Mulher da Minha Vida
          </h1>

          <p className="font-playfair text-lg md:text-2xl text-purple-200/90 font-light max-w-2xl mx-auto italic mb-12 leading-relaxed">
            "De todas as realidades e de todos os sonhos, o meu preferido é estar ao seu lado."
          </p>

          <div className="animate-bounce mt-12 flex flex-col items-center gap-2 text-purple-400">
            <span className="text-xs uppercase tracking-widest font-semibold font-sans-jakarta">Role para baixo</span>
            <ChevronDown className="w-5 h-5" />
          </div>
        </div>
      </header>

      <main className="relative z-10 pb-24 space-y-24">
        {/* Countdown */}
        <section className="px-4">
          <Countdown />
        </section>

        {/* Love Letter */}
        <section className="px-4 bg-gradient-to-b from-transparent via-purple-950/20 to-transparent py-12">
          <LoveLetter />
        </section>

        {/* Reason Cards */}
        <section className="px-4">
          <ReasonCards />
        </section>

        {/* Flower Bouquet Builder */}
        <section className="px-4 bg-gradient-to-b from-transparent via-fuchsia-950/10 to-transparent py-12">
          <FlowerBouquet />
        </section>

        {/* Memory Timeline */}
        <section className="px-4">
          <MemoryTimeline />
        </section>

        {/* Love Quiz */}
        <section className="px-4 bg-gradient-to-b from-transparent via-purple-950/20 to-transparent py-12">
          <LoveQuiz />
        </section>
      </main>

      {/* Music Box Background Player */}
      <MusicBox />

      {/* Footer */}
      <footer className="border-t border-purple-500/20 py-12 px-4 text-center text-purple-400 text-sm relative z-10 bg-slate-950">
        <div className="max-w-md mx-auto">
          <Heart className="w-6 h-6 fill-purple-500 text-purple-500 mx-auto mb-4 animate-heartbeat" />
          <p className="font-dancing text-xl text-purple-200 mb-2">Com todo o meu amor, para sempre.</p>
          <p className="text-xs text-purple-400/60 font-sans-jakarta">Criado especialmente para você celebrar seus 20 anos com o coração cheio de carinho.</p>
          <p className="text-[10px] text-purple-500/40 mt-6 font-mono tracking-widest uppercase">08.04.2026 • Feliz Aniversário</p>
        </div>
      </footer>
    </div>
  );
}