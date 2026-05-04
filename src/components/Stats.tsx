import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TrendingUp, Trophy, Users } from 'lucide-react';

export const Stats = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const stats = [
    { icon: Users, value: '1000+', label: 'Active Students' },
    { icon: Trophy, value: '95%', label: 'Course Completion' },
    { icon: TrendingUp, value: '+400', label: 'Average Rating Growth' },
  ];

  return (
    <section id="stats" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-950">Our Impact</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-8 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-blue-50 text-brand">
                <Icon size={26} />
              </div>
              <p className="text-4xl font-bold text-slate-950">{value}</p>
              <p className="mt-2 text-slate-600">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Expert Coaches', value: '10+' },
              { label: 'Cities Served', value: '10+' },
              { label: 'Languages', value: '5' },
              { label: 'Student Reviews', value: '4.9/5' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-brand text-3xl font-bold mb-2">{stat.value}</p>
                <p className="text-slate-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

