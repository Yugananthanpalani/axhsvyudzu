import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BookOpenCheck, GraduationCap, MessagesSquare, Trophy } from 'lucide-react';
import aboutChessBoard from '../assets/about-chess-board-floating.png';

export const About = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const features = [
    { icon: BookOpenCheck, text: 'Structured curriculum from beginner to advanced' },
    { icon: GraduationCap, text: 'Personalized learning plans and progress reviews' },
    { icon: MessagesSquare, text: 'Live coaching sessions with trained mentors' },
    { icon: Trophy, text: 'Tournament preparation and performance analysis' },
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">About Our Academy</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-slate-950">Professional chess training for serious growth</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Grandmaster Chess Academy combines disciplined coaching, practical game review, and guided study plans for students who want measurable progress.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Every program is designed around clear learning outcomes, regular feedback, and a balanced mix of tactics, openings, endgames, and competitive readiness.
            </p>
            <div className="mt-8 grid gap-4">
              {features.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-slate-700">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-50 text-brand">
                    <Icon size={18} />
                  </span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            className="relative"
            animate={inView ? { y: [0, -10, 0] } : { y: 0 }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src={aboutChessBoard}
              alt="Floating high-angle chess board in grayscale"
              className="w-full object-cover"
              loading="lazy"
            />
            <p className="mt-5 text-center text-sm font-medium text-slate-600">A focused academy environment for learning, practice, and competition.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
