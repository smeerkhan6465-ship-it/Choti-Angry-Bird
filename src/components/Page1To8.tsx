import { motion, AnimatePresence } from 'motion/react';
import { PageProps } from '@/types';
import { Bot, BookOpen, Clock, Heart, MessageCircle, AlertTriangle, CloudRain, Star, ArrowLeft } from 'lucide-react';
import { cn } from '@/utils';
import { useState } from 'react';

// Page 0: Loading Screen
export function LoadingScreen({ isActive }: PageProps) {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 text-indigo-900 px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        animate={{ y: [0, -10, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="mb-8 relative"
      >
        <Bot size={80} className="text-indigo-500" />
        <motion.div 
          className="absolute -top-2 -right-2 text-yellow-400"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          ✨
        </motion.div>
      </motion.div>
      
      <h2 className="text-2xl font-medium tracking-wide">
        Collecting our favorite memories...
      </h2>
      <div className="mt-8 flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 rounded-full bg-indigo-400"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// Page 1: Happy Friendship Day
export function Page1({ onNext }: PageProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 text-center px-6">
      <motion.h1 
        className="text-4xl md:text-5xl lg:text-6xl font-bold text-indigo-900 mb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Happy Friendship Day, <br/>
        <span className="text-blue-500 block mt-2">Ayesha 💙</span>
      </motion.h1>

      <motion.div 
        className="max-w-lg bg-white/40 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/50"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <p className="text-xl text-slate-700 leading-relaxed">
          Some friendships begin because of destiny.<br/><br/>
          Ours started because <br/>
          I couldn't ignore someone <br/>
          who seemed way too smart. 😂
        </p>
      </motion.div>

      <motion.button
        onClick={onNext}
        className="mt-12 px-8 py-4 bg-indigo-600 text-white rounded-full font-medium shadow-lg hover:bg-indigo-700 hover:shadow-indigo-500/30 transition-all flex items-center gap-3 text-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <BookOpen size={24} />
        Turn The First Page
      </motion.button>
    </div>
  );
}

// Page 2: How We Met
export function Page2() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6 max-w-2xl mx-auto w-full">
      <motion.h2 
        className="text-3xl font-bold text-indigo-900 mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        HOW WE MET
      </motion.h2>

      <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-indigo-300 before:to-transparent">
        
        {/* Step 1 */}
        <motion.div 
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-indigo-100 text-indigo-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
            🎮
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/60 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/50">
            <p className="text-slate-700">One random game.</p>
          </div>
        </motion.div>

        {/* Step 2 */}
        <motion.div 
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-indigo-100 text-indigo-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
            👀
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/60 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/50">
            <p className="text-slate-700">I saw your public chat and your audit.</p>
            <p className="text-sm font-medium text-indigo-600 mt-2">"This girl is actually really smart."</p>
          </div>
        </motion.div>

        {/* Step 3 */}
        <motion.div 
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-indigo-100 text-indigo-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
            💬
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/60 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/50">
            <p className="text-slate-700">So... I sent the first message.</p>
            <p className="text-lg font-medium text-pink-500 mt-2">Best decision. 😂</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

// Page 3: Who You Are
export function Page3() {
  const cards = [
    { icon: "📚", text: "Loves learning", color: "bg-blue-100" },
    { icon: "🤖", text: "Loves technology", color: "bg-indigo-100" },
    { icon: "⚙️", text: "Robotics", color: "bg-slate-200" },
    { icon: "🏥", text: "Healthcare", color: "bg-rose-100" },
    { icon: "🇯🇵", text: "Dreams about Japan", color: "bg-red-50" },
    { icon: "🎯", text: "Focused", color: "bg-orange-100" },
    { icon: "💪", text: "Hardworking", color: "bg-yellow-100" },
    { icon: "✨", text: "Dedicated", color: "bg-purple-100" },
    { icon: "🌸", text: "Always trying to improve", color: "bg-pink-100" },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6">
      <motion.h2 
        className="text-3xl font-bold text-indigo-900 mb-10 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        WHO YOU ARE
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-4 max-w-3xl">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            className={cn("flex items-center gap-3 px-6 py-4 rounded-2xl shadow-sm backdrop-blur-md border border-white/60 hover:shadow-lg transition-shadow cursor-default", card.color)}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
            whileHover={{ y: -5, scale: 1.05 }}
          >
            <span className="text-2xl">{card.icon}</span>
            <span className="font-medium text-slate-800">{card.text}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Page 5: Angry Bird Mode
export function Page5() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6">
      <motion.div 
        className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-2xl border-2 border-red-100 relative overflow-hidden"
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
      >
        {/* Siren light effect */}
        <motion.div 
          className="absolute -top-20 -left-20 w-40 h-40 bg-red-500/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
        
        <div className="relative z-10 flex flex-col items-center text-center">
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, repeatDelay: 2 }}
            className="text-6xl mb-6 drop-shadow-md"
          >
            🐦
          </motion.div>
          
          <h2 className="text-2xl font-bold text-red-600 mb-6 uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="text-red-500" /> Mission Rules
          </h2>
          
          <div className="bg-red-50 p-4 rounded-xl border border-red-100 w-full mb-4">
            <p className="text-red-800 font-medium flex items-center justify-center gap-2">
              <span className="text-xl">🚫</span> Sameer is NOT allowed to eat ice cream.
            </p>
          </div>
          
          <div className="w-full text-left space-y-4 mt-4">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Reason</span>
              <p className="text-slate-700 font-medium">He catches a cold.</p>
            </div>
            
            <div>
              <span className="text-xs font-bold text-red-400 uppercase tracking-wider">Punishment</span>
              <p className="text-red-600 font-bold text-lg animate-pulse">Angry Bird Mode Activated.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Page 6: Choti Bacchi
export function Page6() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6 text-center">
      <motion.div
        className="max-w-md w-full bg-yellow-50/80 backdrop-blur-md rounded-3xl p-10 shadow-lg border border-yellow-200"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.div 
          className="text-5xl mb-6"
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          🧒🏻
        </motion.div>
        
        <p className="text-xl text-slate-700 mb-6 font-medium">
          My memory is officially broken.
        </p>
        
        <p className="text-lg text-slate-600 mb-2">
          For some reason...
        </p>
        <p className="text-lg text-slate-600 mb-6">
          my brain keeps remembering
        </p>
        
        <div className="flex justify-center items-baseline gap-4 mb-8">
          <motion.span 
            className="text-6xl font-black text-yellow-500 drop-shadow-sm"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            15
          </motion.span>
          <span className="text-xl text-slate-400">instead of</span>
          <span className="text-3xl font-bold text-slate-300 line-through">17</span>
        </div>
        
        <motion.p 
          className="text-2xl font-bold text-indigo-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Sorry Choti Bacchi. 😂
        </motion.p>
      </motion.div>
    </div>
  );
}

// Page 7: Our Daily Chaos
export function Page7() {
  const [activePopup, setActivePopup] = useState<{ icon: string, title: string, text: string } | null>(null);

  const cards = [
    { icon: "😂", text: "Me trying to annoy you", popupTitle: "The Annoyance Plan", popupText: "You know...\nHalf of our friendship\nis just me trying\nto make you angry. 😂" },
    { icon: "😤", text: "You pretending to be angry", popupTitle: "The Angry Face", popupText: "You think I don't know you're just pretending?\nYour 'angry' face is actually hilarious." },
    { icon: "🍦", text: "Ice Cream Ban", popupTitle: "Mission Impossible", popupText: "The most strictly enforced law in our friendship.\nI just want one scoop... 🥺" },
    { icon: "🤖", text: "Random tech talks", popupTitle: "Geek Mode", popupText: "From robotics to the future of AI.\nI could listen to your tech ideas all day." },
    { icon: "🇯🇵", text: "Japan", popupTitle: "The Dream Destination", popupText: "One day you'll be walking under the cherry blossoms.\nAnd I'll be cheering for you." },
    { icon: "📚", text: "Study Mode", popupTitle: "Focus Mode: ON", popupText: "When you get into study mode, nothing can stop you.\nYour dedication is inspiring." },
    { icon: "☕", text: "Future discussions", popupTitle: "Planning Ahead", popupText: "Talking about life, careers, and big dreams.\nI know you're going to achieve all of them." },
    { icon: "🐦", text: "Angry Bird Activated", popupTitle: "Code Red", popupText: "Siren sounds.\nTarget locked.\nAngry Bird mode is fully operational." },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6">
      <motion.h2 
        className="text-3xl font-bold text-orange-600 mb-10 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        OUR DAILY CHAOS
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl w-full">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            onClick={() => setActivePopup({ icon: card.icon, title: card.popupTitle, text: card.popupText })}
            className="aspect-square flex flex-col items-center justify-center gap-4 bg-white/70 backdrop-blur-sm p-4 rounded-3xl shadow-sm border border-white/80 hover:shadow-md transition-all text-center group cursor-pointer"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: "spring" }}
            whileHover={{ y: -5, rotate: i % 2 === 0 ? 3 : -3 }}
          >
            <span className="text-4xl group-hover:scale-125 transition-transform duration-300">{card.icon}</span>
            <span className="font-medium text-sm text-slate-700">{card.text}</span>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activePopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 bg-orange-50/95 backdrop-blur-md"
          >
            <motion.button
              onClick={() => setActivePopup(null)}
              className="absolute top-8 left-6 sm:left-8 flex items-center gap-2 px-4 py-2 bg-white/50 hover:bg-white rounded-full shadow-sm text-slate-700 transition-all font-medium"
              whileHover={{ x: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeft size={18} />
              Back
            </motion.button>

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-orange-100 text-center"
            >
              <motion.div 
                className="text-6xl mb-6"
                animate={{ rotate: [0, -5, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                {activePopup.icon}
              </motion.div>
              <h3 className="text-2xl font-bold text-orange-600 mb-4">{activePopup.title}</h3>
              <p className="text-lg text-slate-700 whitespace-pre-wrap leading-relaxed">{activePopup.text}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Page 8: Juwi Section
export function Page8() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] py-12 pb-32 px-6">
      <motion.h2 
        className="text-3xl font-bold text-purple-700 mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        THE JUWI SECTION 😂
      </motion.h2>

      <div className="w-full max-w-lg space-y-6">
        {/* Me */}
        <motion.div 
          className="flex flex-col items-end"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-xs font-bold text-slate-400 mb-1 pr-2">Me</span>
          <div className="bg-blue-500 text-white p-4 rounded-2xl rounded-tr-sm shadow-md max-w-[80%]">
            <p>"Can you introduce me to Juwi?"</p>
          </div>
        </motion.div>

        {/* You */}
        <motion.div 
          className="flex flex-col items-start"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
        >
          <span className="text-xs font-bold text-slate-400 mb-1 pl-2">You</span>
          <div className="bg-white text-slate-800 p-4 rounded-2xl rounded-tl-sm shadow-md border border-slate-100 max-w-[80%] flex items-center gap-2">
            <span className="text-xl">😤</span>
            <p className="font-bold text-lg">"NO."</p>
          </div>
        </motion.div>

        {/* Me */}
        <motion.div 
          className="flex flex-col items-end"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.4 }}
        >
          <span className="text-xs font-bold text-slate-400 mb-1 pr-2">Me</span>
          <div className="bg-blue-500 text-white p-4 rounded-2xl rounded-tr-sm shadow-md max-w-[80%] flex items-center gap-2">
            <span className="text-xl">🥺</span>
            <p>"Please?"</p>
          </div>
        </motion.div>

        {/* You */}
        <motion.div 
          className="flex flex-col items-start"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.0 }}
        >
          <span className="text-xs font-bold text-slate-400 mb-1 pl-2">You</span>
          <div className="bg-white text-slate-800 p-4 rounded-2xl rounded-tl-sm shadow-md border border-slate-100 max-w-[80%] flex items-center gap-2">
            <span className="text-xl">🐦</span>
            <p className="font-bold text-xl text-red-500">"Still NO."</p>
          </div>
        </motion.div>
        
        <motion.div
          className="text-center mt-12 text-4xl"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: 2.5, type: "spring", bounce: 0.6 }}
        >
          😂😂😂
        </motion.div>
      </div>
    </div>
  );
}
