import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { cn } from '@/utils';

// Page 9: Typewriter
export function Page9() {
  const text = `Sometimes...\n\nI feel like you think\nthat maybe\nyour words\nor your jokes\nor the way you talk\nmight annoy me.\n\nTruth?\n\nNot even once.\nI've never felt bothered.\nI genuinely enjoy talking with you.\n\nEven our random arguments\nmake our friendship more fun.`;
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6">
      <motion.div 
        className="max-w-lg w-full bg-white/50 backdrop-blur-sm p-8 rounded-2xl shadow-sm border border-indigo-100"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <motion.p
          className="text-lg md:text-xl text-slate-700 leading-loose whitespace-pre-wrap font-serif"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          {text}
        </motion.p>
      </motion.div>
    </div>
  );
}

// Page 10: The Future
export function Page10() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6 text-center text-white">
      <motion.h2 
        className="text-3xl font-bold mb-12 tracking-wider text-indigo-200"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        THE FUTURE
      </motion.h2>

      <motion.div
        className="max-w-md space-y-8 text-lg md:text-xl font-light"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1.5 }}
      >
        <p>
          I know <br/>
          how serious you are <br/>
          about your dreams.
        </p>
        <p>
          And honestly...
        </p>
        <p className="font-medium text-indigo-300">
          seeing you become successful <br/>
          would make me genuinely happy.
        </p>
        <p>
          I'll always support you <br/>
          however I can.
        </p>
      </motion.div>
    </div>
  );
}

// Page 11: A Small Wish
export function Page11() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6 text-center text-white">
      <motion.h2 
        className="text-3xl font-bold mb-12 tracking-wider text-blue-200 drop-shadow-[0_0_15px_rgba(191,219,254,0.5)]"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        A SMALL WISH
      </motion.h2>

      <motion.div
        className="max-w-lg space-y-6 text-lg font-light leading-relaxed drop-shadow-md"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1.5 }}
      >
        <p>I know you've been thinking about joining the military.</p>
        <p>I'll always respect whatever path you choose.</p>
        <p className="mt-8">I just hope...</p>
        <p className="font-medium text-blue-200">
          that life keeps you safe,<br/>
          healthy,<br/>
          and lets you achieve every dream you've worked so hard for.
        </p>
        <p className="mt-8 italic text-slate-300">
          Because...<br/>
          I'd much rather hear about your next achievement<br/>
          than ever worry about losing such a wonderful friend.
        </p>
      </motion.div>
    </div>
  );
}

// Page 12: Something I hope
export function Page12() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6 text-center text-white relative">
      {/* Moon */}
      <motion.div 
        className="absolute top-20 right-20 w-32 h-32 rounded-full bg-slate-100 shadow-[0_0_60px_rgba(241,245,249,0.8)] opacity-80 mix-blend-screen"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 0.8 }}
        transition={{ duration: 2 }}
      />

      <motion.h2 
        className="text-3xl font-bold mb-12 tracking-wider text-slate-200 z-10"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        SOMETHING I HOPE
      </motion.h2>

      <motion.div
        className="max-w-lg space-y-6 text-lg font-light leading-relaxed z-10 text-slate-200"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 2 }}
      >
        <p>There are still things you've never told me.</p>
        <p>Maybe one day you will.<br/>Maybe not.</p>
        <p className="mt-8">Either way...</p>
        <p>
          I hope<br/>
          whatever has ever hurt you,<br/>
          whatever you've silently carried,<br/>
          whatever you've never talked about...
        </p>
        <p className="text-xl font-medium text-white mt-8 drop-shadow-md">
          Allah eases it for you<br/>
          and fills your life with peace and happiness.
        </p>
        <p className="text-2xl mt-4 font-serif italic text-white">Ameen.</p>
      </motion.div>
    </div>
  );
}

// Page 13: Interactive Station
export function Page13() {
  const [activePopup, setActivePopup] = useState<{ id: number, text: string } | null>(null);

  const buttons = [
    { id: "annoy", label: "😂 Annoy Ayesha", text: "Warning: Angry bird mode might activate if you press this too many times!" },
    { id: "tech", label: "🤖 Tech Mode", text: "Did you know that you are smarter than you think? Keep coding!" },
    { id: "icecream", label: "🍦 Ice Cream Check", text: "Checking... NO ICE CREAM FOR SAMEER DETECTED. Good job." },
    { id: "motivate", label: "🌸 Daily Motivation", text: "You are hardworking, capable, and you will achieve your dreams. Keep going!" },
    { id: "japan", label: "🇯🇵 Japan Mode", text: "One day you will walk the streets of Tokyo. Don't stop dreaming." }
  ];

  const handlePress = (id: string, text: string) => {
    const newId = Date.now();
    setActivePopup({ id: newId, text });
    if (id === 'icecream') {
      confetti({ particleCount: 50, spread: 60, colors: ['#fbbf24', '#f87171'] });
    } else if (id === 'japan') {
      confetti({ particleCount: 30, spread: 100, colors: ['#fbcfe8', '#fce7f3'], shapes: ['circle'] });
    } else {
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
    }
    setTimeout(() => setActivePopup(prev => prev?.id === newId ? null : prev), 4000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6 relative">
      <motion.h2 
        className="text-3xl font-bold text-indigo-900 mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        INTERACTIVE STATION
      </motion.h2>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        {buttons.map((btn, i) => (
          <motion.button
            key={btn.id}
            onClick={() => handlePress(btn.id, btn.text)}
            className="w-full py-4 px-6 bg-white/70 hover:bg-white backdrop-blur-md rounded-2xl shadow-sm border border-indigo-100 font-medium text-slate-700 hover:text-indigo-600 transition-all hover:shadow-md flex items-center justify-between"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {btn.label}
            <span className="text-indigo-300">→</span>
          </motion.button>
        ))}
      </div>

      {/* Popup */}
      <AnimatePresence mode="wait">
        {activePopup && (
          <motion.div
            key={activePopup.id}
            className="fixed bottom-32 md:bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-indigo-900 text-white p-6 rounded-2xl shadow-2xl text-center pointer-events-none z-50"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            transition={{ type: "spring", bounce: 0.4 }}
          >
            {activePopup.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Page 14: Friendship Meter
export function Page14() {
  const meters = [
    { label: "Friendship", color: "bg-pink-500" },
    { label: "Learning Together", color: "bg-blue-500" },
    { label: "Chaos", color: "bg-orange-500" },
    { label: "Support", color: "bg-indigo-500" },
    { label: "Respect", color: "bg-teal-500" },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6 w-full">
      <motion.h2 
        className="text-3xl font-bold text-teal-900 mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        FRIENDSHIP METER
      </motion.h2>

      <div className="w-full max-w-md space-y-8">
        {meters.map((meter, i) => (
          <div key={i} className="w-full">
            <div className="flex justify-between mb-2">
              <span className="font-medium text-teal-800">{meter.label}</span>
              <span className="font-bold text-teal-900">100%</span>
            </div>
            <div className="h-4 w-full bg-white/50 rounded-full overflow-hidden shadow-inner border border-teal-100">
              <motion.div 
                className={cn("h-full rounded-full shadow", meter.color)}
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: i * 0.2, type: "spring", bounce: 0.2 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Page 15: Secret Letter
export function Page15() {
  const [isOpen, setIsOpen] = useState(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#818cf8', '#fbcfe8', '#67e8f9']
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-4 md:px-6">
      <motion.h2 
        className="text-3xl font-bold text-pink-900 mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        SECRET LETTER
      </motion.h2>

      {!isOpen ? (
        <motion.div
          className="relative w-64 h-48 bg-pink-100 rounded-lg shadow-xl cursor-pointer border border-pink-200 flex items-center justify-center hover:shadow-2xl transition-shadow"
          onClick={() => { setIsOpen(true); triggerConfetti(); }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          {/* Envelope flap */}
          <div className="absolute top-0 left-0 w-0 h-0 border-l-[128px] border-r-[128px] border-t-[80px] border-transparent border-t-pink-200 rounded-t-lg z-10 pointer-events-none drop-shadow-md"></div>
          
          <div className="bg-red-400 text-white p-3 rounded-full shadow-md z-20">
            <span className="text-2xl">💌</span>
          </div>
          <p className="absolute bottom-4 text-pink-800 font-medium text-sm">Tap to open</p>
        </motion.div>
      ) : (
        <motion.div 
          className="w-full max-w-2xl bg-white p-8 md:p-12 rounded-sm shadow-2xl text-slate-800 relative"
          style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cream-paper.png')" }}
          initial={{ scale: 0.8, opacity: 0, rotateX: 90 }}
          animate={{ scale: 1, opacity: 1, rotateX: 0 }}
          transition={{ type: "spring", damping: 15 }}
        >
          {/* Letter style folds */}
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:100%_2rem] mt-10"></div>
          
          <div className="relative z-10 font-serif leading-relaxed text-lg md:text-xl space-y-6">
            <p>Dear Angry Bird,</p>
            <p>Thank you for becoming such an amazing friend.</p>
            <p>
              Thank you for every random conversation, every funny argument, every discussion about technology, every reminder that I shouldn't eat ice cream 😂, and every moment that made our friendship special.
            </p>
            <p>
              I honestly believe you're capable of doing great things in life.
            </p>
            <p>
              Never stop learning.<br/>
              Never stop dreaming.<br/>
              Never stop being yourself.
            </p>
            <p>
              And whenever life feels difficult, remember— you don't have to face everything alone. You'll always have a friend cheering for you.
            </p>
            <p>Happy Friendship Day.</p>
            <p className="mt-8 text-right font-bold italic">— Sameer</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Page 16: Final Page
export function Page16() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6 text-center text-white relative">
      {/* Floating lanterns */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-8 h-10 bg-orange-400 rounded-sm shadow-[0_0_30px_rgba(251,146,60,1)] flex items-end justify-center pb-1 before:content-[''] before:w-6 before:h-2 before:bg-yellow-200 before:rounded-full before:opacity-80"
          style={{
            left: `${15 + (i * 15)}%`,
            bottom: '-20px'
          }}
          animate={{
            y: ['0vh', '-120vh'],
            x: [0, Math.random() * 40 - 20, 0, Math.random() * 40 - 20],
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
          }}
        />
      ))}

      <motion.div
        className="max-w-2xl space-y-8 text-xl font-light leading-relaxed z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
      >
        <p className="text-2xl text-blue-100">
          Some friendships aren't measured <br/>
          by how long they've existed.
        </p>
        <p>They're measured by</p>
        <div className="flex flex-wrap justify-center gap-4 text-2xl font-medium text-white my-6">
          <span className="drop-shadow-md">trust,</span>
          <span className="drop-shadow-md">respect,</span>
          <span className="drop-shadow-md">laughter,</span>
        </div>
        <p>and knowing</p>
        <p className="text-blue-100">
          that someone will always wish the best for you.
        </p>
        
        <div className="mt-16 border-t border-white/20 pt-10">
          <p className="mb-8">
            Thank you for being one of the best friends I've ever had.
          </p>
          <p className="text-3xl font-bold drop-shadow-lg text-white">
            Happy Friendship Day,<br/>
            <span className="text-blue-300 mt-2 block">Angry Bird. 💙🐦</span>
          </p>
          <p className="mt-12 font-serif italic text-blue-200">— Sameer</p>
        </div>
      </motion.div>
    </div>
  );
}
