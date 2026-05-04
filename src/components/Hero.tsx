import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import fake3DPiece from '../assets/chess-fake-3d.png';

interface HeroProps {
  onJoinNow: () => void;
}

export const Hero = ({ onJoinNow }: HeroProps) => {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-[88vh] bg-white relative overflow-hidden border-b border-slate-200"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-40" />
      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-slate-200/50 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-slate-950">
                <span className="block mb-2">Grandmaster Chess</span>
                <span className="gradient-text block">Academy Admissions</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-600 mb-8 max-w-3xl mx-auto lg:mx-0 leading-relaxed"
            >
              Structured chess coaching for students, rated players, and tournament aspirants with live classes, guided practice, and professional progress tracking.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-10"
            >
              <button
                onClick={onJoinNow}
                className="btn-primary rounded-full px-6"
              >
                Join Now <ArrowRight size={18} />
              </button>
              <button
                onClick={() => handleScroll('features')}
                className="btn-secondary rounded-full px-6"
              >
                Learn More
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0"
            >
              {[
                { number: '1K+', label: 'Students' },
                { number: '95%', label: 'Success Rate' },
                { number: '3+', label: 'Master Coaches' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm"
                >
                  <p className="gradient-text text-2xl font-bold mb-1">{stat.number}</p>
                  <p className="text-xs sm:text-sm text-slate-500">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative mx-auto w-full max-w-xl [perspective:1300px]"
          >
            <div className="relative h-[560px] w-full">
              <motion.img
                src={fake3DPiece}
                alt="Dramatic chess piece visual"
                loading="eager"
                className="relative z-10 m-auto h-full w-auto max-w-full object-contain"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
