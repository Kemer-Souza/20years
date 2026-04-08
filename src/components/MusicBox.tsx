import { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function MusicBox() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [notesInterval, setNotesInterval] = useState<number | null>(null);

  const startMusic = () => {
    if (isPlaying) {
      if (notesInterval) {
        window.clearInterval(notesInterval);
        setNotesInterval(null);
      }
      setIsPlaying(false);
      return;
    }

    const ctx = audioCtx || new (window.AudioContext || (window as any).webkitAudioContext)();
    if (!audioCtx) setAudioCtx(ctx);

    setIsPlaying(true);

    const playNote = (freq: number, startTime: number, duration: number, type: 'sine' | 'triangle') => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.15, startTime + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    // Simple romantic melody loop
    const melody = [
      261.63, // C4
      293.66, // D4
      329.63, // E4
      392.00, // G4
      349.23, // F4
      329.63, // E4
      293.66, // D4
    ];

    let beat = 0;
    const interval = window.setInterval(() => {
      const time = ctx.currentTime;
      const freq = melody[beat % melody.length];
      playNote(freq, time, 1.5, 'triangle');

      // Harmony note
      if (beat % 2 === 0) {
        playNote(freq * 1.5, time + 0.2, 1.0, 'sine');
      }

      beat++;
    }, 1000);

    setNotesInterval(interval);
  };

  useEffect(() => {
    return () => {
      if (notesInterval) window.clearInterval(notesInterval);
    };
  }, [notesInterval]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={startMusic}
        className="flex items-center gap-2 px-4 py-3 bg-white/20 backdrop-blur-md border border-purple-300/30 text-white rounded-full shadow-lg hover:bg-white/30 transition-all active:scale-95 group"
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-5 h-5 animate-pulse text-purple-300" />
            <span className="text-sm font-medium">Música de Fundo On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-5 h-5 text-purple-200" />
            <span className="text-sm font-medium">Ligar Som Romântico</span>
          </>
        )}
        <Sparkles className="w-4 h-4 text-yellow-200 group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  );
}