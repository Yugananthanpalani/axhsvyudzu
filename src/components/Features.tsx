import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BarChart3, Target, Users, Video } from 'lucide-react';

export const Features = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const features = [
    { icon: Video, title: 'Live Classes', description: 'Scheduled interactive classes with clear lesson plans and practice assignments.' },
    { icon: Target, title: 'Tactical Training', description: 'Level-based puzzles and calculation drills for stronger board vision.' },
    { icon: Users, title: '1-on-1 Coaching', description: 'Personal mentor sessions for goals, corrections, and tournament preparation.' },
  ];
  const metrics = [
    { label: 'Game Analysis', value: 'Coach Reviewed' },
    { label: 'Opening Study', value: 'Structured' },
    { label: 'Video Library', value: '1000+ Hours' },
    { label: 'Progress Reports', value: 'Monthly' },
  ];

  return (
    <section id="features" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-950">Academy Programs</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">A practical training system built for students, parents, and competitive players.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-blue-50 text-brand">
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-3">{title}</h3>
              <p className="text-slate-600 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <BarChart3 size={18} className="mx-auto mb-2 text-brand" />
              <p className="text-brand text-sm font-semibold mb-1">{metric.value}</p>
              <p className="text-slate-500 text-xs">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

