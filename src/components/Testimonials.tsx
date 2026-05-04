import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star } from 'lucide-react';

export const Testimonials = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const testimonials = [
    { name: 'Aarav Mehta', title: 'Rated Player', quote: 'The weekly reviews helped me understand where I was losing games and how to correct it.' },
    { name: 'Nisha Rao', title: 'Parent', quote: 'The academy gives clear feedback and keeps the training disciplined without overwhelming the child.' },
    { name: 'Rohan Iyer', title: 'Tournament Student', quote: 'Opening prep and endgame practice became much more structured after joining.' },
    { name: 'Priya Shah', title: 'Beginner Batch', quote: 'I started from the basics and now I can play confidently with a plan.' },
  ];

  return (
    <section id="testimonials" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-950">Student Feedback</h2>
          <p className="text-slate-600 text-lg">Trusted by learners and families across academy programs.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <p className="font-semibold text-slate-950">{testimonial.name}</p>
              <p className="text-brand text-sm">{testimonial.title}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

