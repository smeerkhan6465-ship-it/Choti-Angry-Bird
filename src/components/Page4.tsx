import { motion, useAnimationControls } from 'motion/react';
import { useEffect, useState } from 'react';

const QUALITIES = [
  "Curious", "Intelligent", "Kind", "Funny", "Responsible",
  "Determined", "Creative", "Supportive", "Patient", "Disciplined",
  "Hardworking", "Reliable", "Honest", "Focused", "Optimistic",
  "Brilliant", "Thoughtful", "Caring", "Ambitious", "Logical",
  "Perceptive", "Resilient", "Gentle", "Bright", "Sensible",
  "Practical", "Observant", "Sincere", "Understanding", "Forgiving",
  "Generous", "Resourceful", "Courageous", "Calm", "Energetic",
  "Trustworthy", "Loyal", "Inspiring", "Modest", "Exceptional"
];

export function Page4() {
  const [activeWord, setActiveWord] = useState<string>("Intelligent");
  
  useEffect(() => {
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * QUALITIES.length);
      setActiveWord(QUALITIES[randomIdx]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6 overflow-x-hidden">
      <motion.h2 
        className="text-3xl font-bold text-indigo-900 mb-2 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        THE THINGS I ADMIRE
      </motion.h2>
      <motion.p
        className="text-indigo-600/60 mb-12 text-sm uppercase tracking-widest font-medium"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        (And there are many more)
      </motion.p>

      <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center">
        {/* The rotating container */}
        <motion.div 
          className="absolute inset-0 rounded-full border border-indigo-200/50"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          {QUALITIES.slice(0, 20).map((quality, index) => {
            const angle = (index / 20) * 360;
            const radius = 160;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;

            return (
              <div
                key={index}
                className="absolute flex items-center justify-center w-full h-full pointer-events-none"
                style={{ transform: `rotate(${angle}deg)` }}
              >
                <div 
                  className="absolute text-[10px] sm:text-xs font-medium text-indigo-400/60 whitespace-nowrap"
                  style={{ transform: `translateX(${radius}px) rotate(90deg)` }}
                >
                  {quality}
                </div>
              </div>
            );
          })}
        </motion.div>
        
        {/* Outer rotating container */}
        <motion.div 
          className="absolute inset-[-40px] rounded-full border border-pink-200/30 hidden sm:block"
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        >
          {QUALITIES.slice(20, 40).map((quality, index) => {
            const angle = (index / 20) * 360;
            const radius = 200;
            
            return (
              <div
                key={index}
                className="absolute flex items-center justify-center w-full h-full pointer-events-none"
                style={{ transform: `rotate(${angle}deg)` }}
              >
                <div 
                  className="absolute text-[10px] font-medium text-pink-400/40 whitespace-nowrap"
                  style={{ transform: `translateX(${radius}px) rotate(90deg)` }}
                >
                  {quality}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Center glowing word */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="w-32 h-32 rounded-full bg-white shadow-[0_0_40px_rgba(167,139,250,0.4)] flex items-center justify-center">
            <motion.p 
              key={activeWord}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.5 }}
              className="text-lg font-bold text-indigo-600 text-center px-4"
            >
              {activeWord}
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}
