import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/utils';

const BACKGROUNDS = [
  "from-blue-100 to-indigo-50", // 0 Loading
  "from-sky-100 via-blue-50 to-purple-100", // 1 Intro
  "from-indigo-50 to-pink-50", // 2 How We Met
  "from-blue-100 to-teal-50", // 3 Who You Are
  "from-purple-100 to-indigo-100", // 4 Admire
  "from-red-50 to-orange-50", // 5 Angry Bird
  "from-yellow-50 to-pink-50", // 6 Choti Bacchi
  "from-orange-50 to-yellow-100", // 7 Daily Chaos
  "from-pink-100 to-purple-100", // 8 Juwi
  "from-indigo-100 to-blue-200", // 9 Typewriter
  "from-indigo-900 via-purple-900 to-black", // 10 The Future
  "from-blue-900 via-indigo-900 to-purple-900", // 11 A Small Wish
  "from-slate-900 via-blue-900 to-slate-800", // 12 Something I hope
  "from-cyan-100 to-blue-100", // 13 Interactive
  "from-green-50 to-teal-100", // 14 Friendship Meter
  "from-rose-100 to-pink-50", // 15 Secret Letter
  "from-slate-950 via-indigo-950 to-blue-950" // 16 Final
];

export function Background({ pageIndex }: { pageIndex: number }) {
  const isNight = pageIndex === 10 || pageIndex === 11 || pageIndex === 12 || pageIndex === 16;
  const isAngry = pageIndex === 5;
  const isTech = pageIndex === 3 || pageIndex === 13;
  const isFunny = pageIndex === 5 || pageIndex === 6 || pageIndex === 7 || pageIndex === 8 || pageIndex === 14;
  const showSakura = pageIndex === 1 || pageIndex === 2 || pageIndex === 4 || pageIndex === 15;
  const showFireflies = isNight || pageIndex === 9 || pageIndex === 11 || pageIndex === 12;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 transition-colors duration-1000 bg-slate-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={pageIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className={cn("absolute inset-0 bg-gradient-to-br", BACKGROUNDS[pageIndex] || BACKGROUNDS[1])}
        />
      </AnimatePresence>

      {/* Floating Stars for night pages */}
      <AnimatePresence>
        {isNight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={`star-${i}`}
                className="absolute bg-white rounded-full"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: `${Math.random() * 3 + 1}px`,
                  height: `${Math.random() * 3 + 1}px`,
                }}
                animate={{
                  opacity: [0.1, 0.9, 0.1],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: Math.random() * 4 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fireflies */}
      <AnimatePresence>
        {showFireflies && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {[...Array(25)].map((_, i) => (
              <motion.div
                key={`firefly-${i}`}
                className="absolute w-1.5 h-1.5 rounded-full bg-yellow-200 shadow-[0_0_12px_rgba(253,224,71,0.9)]"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  x: [0, (Math.random() - 0.5) * 150, (Math.random() - 0.5) * 300, 0],
                  y: [0, (Math.random() - 0.5) * 150, (Math.random() - 0.5) * 300, 0],
                  opacity: [0, 1, 0.5, 0],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Cherry Blossoms */}
      <AnimatePresence>
        {showSakura && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={`sakura-${i}`}
                className="absolute w-3 h-2 bg-pink-200/60 rounded-full blur-[1px]"
                style={{
                  top: `-5%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: ['0vh', '110vh'],
                  x: [0, Math.random() * 100 - 50, Math.random() * 200 - 100],
                  rotate: [0, 180, 360],
                  opacity: [0, 0.8, 0],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  ease: "linear",
                  delay: Math.random() * 10,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tech Particles */}
      <AnimatePresence>
        {isTech && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={`tech-${i}`}
                className="absolute text-cyan-300/40 font-mono text-xs sm:text-sm"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -50, 0],
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: Math.random() * 4 + 3,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                }}
              >
                {Math.random() > 0.5 ? '01' : '10'}
              </motion.div>
            ))}
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={`robot-${i}`}
                className="absolute text-blue-400/20 text-2xl"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  x: [0, 10, 0],
                  opacity: [0, 0.4, 0],
                }}
                transition={{
                  duration: Math.random() * 6 + 4,
                  repeat: Infinity,
                  delay: Math.random() * 5,
                }}
              >
                🤖
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Funny Bubbles/Emojis */}
      <AnimatePresence>
        {isFunny && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={`funny-${i}`}
                className="absolute text-2xl opacity-20"
                style={{
                  bottom: `-10%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: ['0vh', '-110vh'],
                  x: [0, Math.sin(i) * 50, 0],
                  rotate: [0, 180, 360],
                  opacity: [0, 0.4, 0],
                }}
                transition={{
                  duration: Math.random() * 8 + 8,
                  repeat: Infinity,
                  ease: "linear",
                  delay: Math.random() * 5,
                }}
              >
                {['😂', ' bubbles', '✨', '🐦', '🍦'][i % 5] === ' bubbles' ? (
                   <div className="w-4 h-4 rounded-full border border-blue-300/30 bg-blue-100/10" />
                ) : (
                   ['😂', ' bubbles', '✨', '🐦', '🍦'][i % 5]
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Paper airplanes */}
      <AnimatePresence>
        {(pageIndex === 1 || pageIndex === 16) && (
          <motion.div
             initial={{ opacity: 0 }}
             animate={{
               opacity: 1,
               x: ['0vw', '110vw'],
               y: [0, -50, 20, -20],
               rotate: [45, 60, 45, 50]
             }}
             exit={{ opacity: 0 }}
             className="absolute top-[20%] left-[-10%] text-white opacity-40 text-4xl"
             transition={{ duration: 15, ease: "linear", repeat: Infinity }}
          >
            ✈️
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Light Rays for emotional pages */}
      <AnimatePresence>
        {(pageIndex === 4 || pageIndex === 9 || pageIndex === 11) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 overflow-hidden"
          >
            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(255,255,255,0)_0%,rgba(255,255,255,0.05)_50%,rgba(255,255,255,0)_100%)] animate-[spin_60s_linear_infinite]" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
