import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  isHome?: boolean;
  onJoinNow: () => void;
}

export const Navbar = ({ isHome = false, onJoinNow }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const lastScrollY = useRef(0);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Features', href: '#features' },
    { label: 'Plans', href: '#pricing' },
    { label: 'Stats', href: '#stats' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastScrollY.current;
      const scrollingUp = currentY < lastScrollY.current;

      if (currentY < 60) {
        setIsCompact(false);
        lastScrollY.current = currentY;
        return;
      }

      if (scrollingDown && currentY - lastScrollY.current > 4) {
        setIsCompact(true);
        setIsOpen(false);
      }

      if (scrollingUp && lastScrollY.current - currentY > 4) {
        setIsCompact(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 md:px-8 w-full"
    >
      <motion.div
        animate={
          isCompact
            ? { width: 'max-content', maxWidth: 'max-content' }
            : { width: '100%', maxWidth: '1280px' }
        }
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="rounded-[32px] border border-white/40 bg-white/40 px-4 shadow-[0_8px_32px_rgba(0,0,0,0.1)] backdrop-blur-xl sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className={`${isCompact ? 'h-12 justify-center' : 'h-16 justify-between'} flex items-center transition-all`}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handleNavClick('#home')}
          >
            <img src="/logo.png" alt="Logo" className="w-8 h-8 rounded-md" />
            <span className="text-slate-950 font-bold text-lg whitespace-nowrap">Grandmaster Chess Academy</span>
          </motion.div>

          <motion.div
            animate={isCompact ? { opacity: 0, scale: 0.96, width: 0 } : { opacity: 1, scale: 1, width: 'auto' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`${isCompact ? 'hidden pointer-events-none overflow-hidden' : 'hidden md:flex'} items-center space-x-8`}
          >
            {isHome &&
              navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * (index + 1) }}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="nav-link text-sm font-medium"
                >
                  {item.label}
                </motion.a>
              ))}
          </motion.div>

          <motion.div
            animate={isCompact ? { opacity: 0, scale: 0.96, width: 0 } : { opacity: 1, scale: 1, width: 'auto' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`${isCompact ? 'hidden pointer-events-none overflow-hidden' : 'hidden sm:flex'} items-center gap-3`}
          >
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              onClick={onJoinNow}
              className="btn-primary rounded-full text-sm"
            >
              Join Now
            </motion.button>
          </motion.div>

          {!isCompact && (
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-slate-700 hover:text-brand transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>

        {isOpen && !isCompact && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4 space-y-2"
          >
            {isHome &&
              navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="block px-4 py-2 text-slate-700 hover:text-brand hover:bg-blue-50 rounded-md transition-colors"
                >
                  {item.label}
                </a>
              ))}
            <button onClick={onJoinNow} className="btn-primary rounded-full w-full mt-4">
              Join Now
            </button>
          </motion.div>
        )}
      </motion.div>
    </motion.nav>
  );
};
