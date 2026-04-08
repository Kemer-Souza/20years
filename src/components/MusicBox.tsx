import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function MusicBox() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = () => {
    if (!audioRef.current) {
      const audio = new Audio('/music/music.mp3');
      audio.loop = true;
      audio.preload = 'auto';
      audioRef.current = audio;
    }

    const audio = audioRef.current;

    if (isPlaying) {
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
      return;
    }

    void audio.play().then(() => {
      setIsPlaying(true);
    }).catch(() => {
      setIsPlaying(false);
    });
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={startMusic}
        className="flex items-center gap-2 px-4 py-3 bg-white/20 backdrop-blur-md border border-purple-300/30 text-white rounded-full shadow-lg hover:bg-white/30 transition-all active:scale-95 group"
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-5 h-5 animate-pulse text-purple-300" />
            <span className="text-sm font-medium">Nossa musica tocando</span>
          </>
        ) : (
          <>
            <VolumeX className="w-5 h-5 text-purple-200" />
            <span className="text-sm font-medium">Tocar nossa musica</span>
          </>
        )}
        <Sparkles className="w-4 h-4 text-yellow-200 group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  );
}
