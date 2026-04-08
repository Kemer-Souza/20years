import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Calendar, Heart, Gift, Sparkles } from 'lucide-react';

export default function Countdown() {
  const targetDate = new Date('2026-04-08T00:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
    isBirthday: false
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        setTimeLeft({ dias: 0, horas: 0, minutos: 0, segundos: 0, isBirthday: true });
        return;
      }

      const dias = Math.floor(distance / (1000 * 60 * 60 * 24));
      const horas = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const segundos = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ dias, horas, minutos, segundos, isBirthday: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const fireConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#A855F7', '#D8B4FE', '#F472B6', '#E9D5FF']
    });
  };

  useEffect(() => {
    if (timeLeft.isBirthday) {
      fireConfetti();
    }
  }, [timeLeft.isBirthday]);

  return (
    <div className="bg-purple-950/40 backdrop-blur-xl border border-purple-400/20 rounded-3xl p-8 max-w-4xl mx-auto text-center shadow-2xl">
      <div className="inline-flex items-center gap-2 bg-purple-500/10 text-purple-200 px-4 py-1.5 rounded-full text-sm font-medium border border-purple-400/20 mb-6">
        <Calendar className="w-4 h-4" />
        <span>08 de Abril de 2026</span>
      </div>

      <h3 className="font-playfair text-3xl md:text-4xl text-white font-medium mb-4">
        Contagem Regressiva para os seus 20 Anos
      </h3>
      <p className="text-purple-200/80 text-sm max-w-md mx-auto mb-8 font-sans-jakarta">
        Cada segundo ao seu lado é um presente. Mas este momento é muito especial: o início de um novo ciclo brilhante!
      </p>

      {timeLeft.isBirthday ? (
        <div className="py-8 animate-bounce">
          <h1 className="font-dancing text-5xl md:text-7xl text-purple-200 font-bold mb-4 drop-shadow-glow">
            ✨ Feliz Aniversário, Meu Amor! ✨
          </h1>
          <p className="text-xl text-purple-100 font-sans-jakarta font-light">
            O dia mais especial do ano chegou! Hoje celebramos você.
          </p>
          <button
            onClick={fireConfetti}
            className="mt-6 px-8 py-3 bg-purple-500 text-white rounded-full font-medium shadow-lg hover:bg-purple-600 transition-all flex items-center gap-2 mx-auto"
          >
            <Gift className="w-5 h-5" /> Chuva de Confetes!
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl mx-auto">
          {[
            { label: 'Dias', value: timeLeft.dias },
            { label: 'Horas', value: timeLeft.horas },
            { label: 'Minutos', value: timeLeft.minutos },
            { label: 'Segundos', value: timeLeft.segundos },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-purple-900/40 border border-purple-400/10 rounded-2xl p-4 md:p-6 backdrop-blur-md relative overflow-hidden group hover:border-purple-400/30 transition-all"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-fuchsia-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <p className="font-sans-jakarta text-3xl md:text-4xl font-bold text-purple-100 drop-shadow">
                {String(item.value).padStart(2, '0')}
              </p>
              <p className="font-sans-jakarta text-xs text-purple-300 mt-1 uppercase tracking-wider font-semibold">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-10 pt-6 border-t border-purple-500/10 flex justify-center items-center gap-4 text-purple-300">
        <Heart className="w-5 h-5 fill-purple-400 text-purple-400 animate-heartbeat" />
        <span className="text-sm font-sans-jakarta italic">"Completando 20 anos com o brilho de mil estrelas."</span>
        <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
      </div>
    </div>
  );
}