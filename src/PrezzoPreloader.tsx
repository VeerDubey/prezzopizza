import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';

interface PrezzoPreloaderProps {
  activePage: string;
  setActivePage: (page: any) => void;
  scrolled: boolean;
  loading: boolean;
  onDone: () => void;
}

// 1: Dough, 2: Sauce & Cheese, 3: Toppings, 4: Toss & Expand, 5: Logo Pop, 6: Navbar Move, 7: Done
type LoaderPhase = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export const PrezzoPreloader: React.FC<PrezzoPreloaderProps> = ({
  activePage,
  setActivePage,
  scrolled,
  loading,
  onDone
}) => {
  const [phase, setPhase] = useState<LoaderPhase>(loading ? 1 : 7);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading) {
      setPhase(7);
      return;
    }

    // Fast, geometric sequence timings
    const t2 = setTimeout(() => setPhase(2), 500);  // Sauce & Cheese
    const t3 = setTimeout(() => setPhase(3), 1100); // Toppings
    const t4 = setTimeout(() => setPhase(4), 2000); // Toss & Expand
    const t5 = setTimeout(() => setPhase(5), 2600); // Logo Pop
    const t6 = setTimeout(() => setPhase(6), 3800); // Move to Navbar
    const t7 = setTimeout(() => {
      setPhase(7);
      onDone();
    }, 4500); // Done

    return () => {
      clearTimeout(t2); clearTimeout(t3); clearTimeout(t4);
      clearTimeout(t5); clearTimeout(t6); clearTimeout(t7);
    };
  }, [loading, onDone]);

  const isNavbarMode = phase >= 6;
  const isScrolledOrNotHome = scrolled || activePage !== 'home';

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'story', label: 'Story' },
    { id: 'offers', label: 'Offers' },
    { id: 'menu', label: 'Menu' },
    { id: 'locations', label: 'Boutique' },
    { id: 'franchise', label: 'Partner' }
  ];

  // Geometric toppings for the fast abstract pizza
  const toppings = [
    { top: '20%', left: '30%', color: '#22C55E' }, // Green (Capsicum)
    { top: '60%', left: '20%', color: '#DC2626' }, // Red (Pepperoni)
    { top: '40%', left: '60%', color: '#000000' }, // Black (Olive)
    { top: '70%', left: '70%', color: '#22C55E' }, 
    { top: '25%', left: '65%', color: '#DC2626' }, 
    { top: '50%', left: '40%', color: '#000000' }, 
    { top: '80%', left: '45%', color: '#DC2626' }, 
    { top: '35%', left: '80%', color: '#22C55E' }, 
  ];

  return (
    <>
      <header
        className={
          isNavbarMode
            ? `fixed top-0 left-0 w-full z-[1000] px-4 md:px-10 py-3 md:py-5 flex justify-between items-center transition-all duration-700 ${
                isScrolledOrNotHome
                  ? 'bg-white/90 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border-b border-prezzo-ink/5 py-2 md:py-3.5'
                  : 'bg-transparent'
              }`
            : 'fixed inset-0 z-[1000] flex items-center justify-center overflow-hidden bg-[#CB202D]'
        }
      >
        {/* Phase 1-5: Base Red Background */}
        <AnimatePresence>
          {!isNavbarMode && (
            <motion.div
              key="loader-bg"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="absolute inset-0 bg-[#CB202D] z-10 pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Phase 1-5: The Geometric Pizza */}
        <AnimatePresence>
          {phase < 6 && (
            <motion.div
              key="geometric-pizza"
              initial={{ scale: 0, rotate: -90 }}
              animate={
                phase >= 4
                  ? { scale: 50, rotate: 720, opacity: 1 }
                  : { scale: 1, rotate: 0, opacity: 1 }
              }
              exit={{ opacity: 0 }}
              transition={
                phase >= 4
                  ? { duration: 1.2, ease: [0.77, 0, 0.175, 1] }
                  : { type: 'spring', damping: 20, stiffness: 100 }
              }
              className="absolute z-20 w-48 h-48 md:w-64 md:h-64 rounded-full bg-[#FFFBEB] flex items-center justify-center shadow-2xl pointer-events-none overflow-hidden"
            >
              {/* Sauce */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: phase >= 2 ? 1 : 0 }}
                transition={{ type: 'spring', bounce: 0.5 }}
                className="absolute w-[85%] h-[85%] rounded-full bg-[#E11D48]"
              />

              {/* Cheese */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: phase >= 2 ? 1 : 0 }}
                transition={{ type: 'spring', bounce: 0.4, delay: 0.1 }}
                className="absolute w-[75%] h-[75%] rounded-full bg-[#FBBF24]"
              />

              {/* Toppings */}
              {toppings.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: phase >= 3 ? 1 : 0 }}
                  transition={{ type: 'spring', bounce: 0.6, delay: 0.05 * i }}
                  className="absolute w-4 h-4 md:w-6 md:h-6 rounded-full"
                  style={{ top: t.top, left: t.left, backgroundColor: t.color }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 5 & 6: The Logo */}
        <motion.div
          className={`z-[1010] ${
            isNavbarMode
              ? 'relative flex-shrink-0 w-[120px] md:w-[150px] cursor-pointer'
              : 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] md:w-[320px] pointer-events-none'
          }`}
          onClick={() => isNavbarMode && setActivePage('home')}
          layout
          transition={{ type: 'spring', damping: 25, stiffness: 150, mass: 1.2 }}
        >
          <motion.img
            src="/assets/logo.png"
            alt="Prezzo Pizza"
            className="w-full h-auto drop-shadow-2xl"
            initial={{ scale: 0, opacity: 0, filter: 'blur(10px)' }}
            animate={
              phase >= 5
                ? { scale: 1, opacity: 1, filter: 'blur(0px)' }
                : { scale: 0, opacity: 0, filter: 'blur(10px)' }
            }
            transition={{ type: 'spring', damping: 20, stiffness: 120 }}
          />
        </motion.div>

        {/* Navbar Links & Actions (Phase 6+) */}
        <AnimatePresence>
          {isNavbarMode && (
            <motion.div
              key="nav-content"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 flex justify-end items-center"
            >
              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center gap-8 mr-10">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`font-black uppercase tracking-[0.2em] text-[11px] transition-all relative group ${
                      activePage === item.id
                        ? 'text-prezzo-red'
                        : isScrolledOrNotHome
                        ? 'text-prezzo-ink hover:text-prezzo-red'
                        : 'text-white hover:text-prezzo-yellow'
                    }`}
                  >
                    {item.label}
                    {activePage === item.id && (
                      <motion.div
                        layoutId="active-indicator"
                        className="absolute -bottom-2 left-0 w-full h-[2px] bg-prezzo-red"
                      />
                    )}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-4">
                <button
                  className={`flex items-center gap-2 px-5 py-3 rounded-full font-black text-[10px] md:text-[11px] uppercase tracking-widest transition-all ${
                    isScrolledOrNotHome
                      ? 'bg-prezzo-red text-white hover:bg-prezzo-ink'
                      : 'bg-white text-prezzo-red hover:bg-prezzo-yellow hover:text-prezzo-ink'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="hidden md:inline">Order Now</span>
                </button>

                {/* Mobile Menu Toggle */}
                <button
                  className={`md:hidden p-2 rounded-full ${
                    isScrolledOrNotHome ? 'text-prezzo-ink' : 'text-white'
                  }`}
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  <MenuIcon className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[2000] bg-white flex flex-col items-center justify-center"
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2 text-prezzo-ink hover:text-prezzo-red transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            
            <nav className="flex flex-col items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`font-black uppercase tracking-[0.3em] text-2xl transition-all ${
                    activePage === item.id ? 'text-prezzo-red' : 'text-prezzo-ink hover:text-prezzo-red'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <img src="/assets/logo.png" alt="Prezzo" className="w-32 absolute bottom-12 opacity-20" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PrezzoPreloader;
