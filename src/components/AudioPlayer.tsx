import { useState, useRef, useEffect } from 'react';
import { Music, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/utils';

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // We use a high quality public domain soft piano track
    const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/05/16/audio_03d92eddb1.mp3?filename=soft-piano-110034.mp3');
    audio.loop = true;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={togglePlay}
      className={cn(
        "fixed top-4 right-4 z-50 p-3 rounded-full backdrop-blur-md transition-all shadow-lg",
        isPlaying ? "bg-white/30 text-indigo-900 shadow-white/20" : "bg-black/10 text-white/70"
      )}
      aria-label="Toggle Music"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {isPlaying ? <Music size={20} /> : <VolumeX size={20} />}
      {isPlaying && (
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
      )}
    </motion.button>
  );
}
