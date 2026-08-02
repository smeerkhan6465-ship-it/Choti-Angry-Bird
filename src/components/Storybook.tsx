import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Background } from './Background';
import { AudioPlayer } from './AudioPlayer';
import { LoadingScreen, Page1, Page2, Page3, Page5, Page6, Page7, Page8 } from './Page1To8';
import { Page4 } from './Page4';
import { Page9, Page10, Page11, Page12, Page13, Page14, Page15, Page16 } from './Page9To16';

const PAGES = [
  LoadingScreen,
  Page1,
  Page2,
  Page3,
  Page4,
  Page5,
  Page6,
  Page7,
  Page8,
  Page9,
  Page10,
  Page11,
  Page12,
  Page13,
  Page14,
  Page15,
  Page16
];

export function Storybook() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const isAnimatingRef = useRef(false);
  const currentPageRef = useRef(0);

  useEffect(() => {
    isAnimatingRef.current = isAnimating;
    currentPageRef.current = currentPage;
  }, [isAnimating, currentPage]);

  const handleNext = () => {
    if (isAnimatingRef.current) return;
    
    if (currentPageRef.current === 0) {
      setIsAnimating(true);
      setDirection(1);
      setCurrentPage(1);
      setTimeout(() => setIsAnimating(false), 700);
    } else if (currentPageRef.current > 0 && currentPageRef.current < PAGES.length - 1) {
      setIsAnimating(true);
      setDirection(1);
      setCurrentPage(currentPageRef.current + 1);
      setTimeout(() => setIsAnimating(false), 700);
    }
  };

  const handlePrev = () => {
    if (isAnimatingRef.current) return;
    if (currentPageRef.current > 1) {
      setIsAnimating(true);
      setDirection(-1);
      setCurrentPage(currentPageRef.current - 1);
      setTimeout(() => setIsAnimating(false), 700);
    }
  };

  useEffect(() => {
    // If loading screen, move to next page after 3 seconds
    if (currentPage === 0) {
      const timer = setTimeout(() => {
        handleNext();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Swipe handling
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    const x = e.targetTouches[0].clientX;
    if (x < 25 || x > window.innerWidth - 25) {
      setTouchStart(x);
    } else {
      setTouchStart(0);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart !== 0) {
      setTouchEnd(e.targetTouches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    if (touchStart - touchEnd > 50) {
      handleNext();
    }
    if (touchStart - touchEnd < -50) {
      handlePrev();
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  const CurrentComponent = PAGES[currentPage];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0,
      rotateY: direction > 0 ? 15 : -15,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      rotateY: 0,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 200 : -200,
      opacity: 0,
      rotateY: direction < 0 ? 15 : -15,
      scale: 0.95
    })
  };

  return (
    <div 
      className="relative w-full min-h-[100dvh] font-sans"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <Background pageIndex={currentPage} />
      <AudioPlayer />
      
      {/* Book Container with perspective for 3D flip effect */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: '2000px' }}>
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentPage}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            onAnimationComplete={() => window.scrollTo(0, 0)}
            transition={{
              duration: 0.7,
              ease: "easeInOut"
            }}
            className="absolute inset-0 w-full min-h-[100dvh] h-auto overflow-y-auto overflow-x-hidden transform-gpu"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            <CurrentComponent onNext={handleNext} onPrev={handlePrev} isActive={true} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation & Pagination */}
      {currentPage > 0 && (
        <div className="fixed bottom-0 left-0 w-full p-6 flex justify-between items-center z-50 pointer-events-none">
          <motion.button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className={`pointer-events-auto flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md transition-all ${currentPage === 1 ? 'opacity-0' : 'opacity-100 hover:bg-white/20 bg-black/10 text-slate-800'}`}
            whileHover={{ x: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline font-medium">Previous</span>
          </motion.button>
          
          <div className="pointer-events-auto text-sm font-medium tracking-widest uppercase bg-black/10 backdrop-blur-md px-4 py-1.5 rounded-full text-slate-800 shadow-sm mix-blend-luminosity">
            Page {currentPage} / {PAGES.length - 1}
          </div>

          <motion.button
            onClick={handleNext}
            disabled={currentPage === PAGES.length - 1}
            className={`pointer-events-auto flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md transition-all ${currentPage === PAGES.length - 1 ? 'opacity-0' : 'opacity-100 hover:bg-white/20 bg-black/10 text-slate-800'}`}
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="hidden sm:inline font-medium">Next</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>
      )}
    </div>
  );
}
