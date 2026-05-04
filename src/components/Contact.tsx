import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MapPin, Phone } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;
const fieldClass = 'w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-blue-100';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-950">Contact Admissions</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">Speak with the academy team about batches, schedules, and course recommendations.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            {[
              { icon: Mail, label: 'Email', value: 'hello@grandmasterchess.com', href: 'mailto:hello@grandmasterchess.com' },
              { icon: Phone, label: 'Phone', value: '+91 9653765234', href: 'tel:+919653765234' },
              { icon: MapPin, label: 'Location', value: "St. Antony's Matriculation Higher Secondary School, India", href: '#' },
            ].map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} className="flex items-start gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-white text-brand shadow-sm">
                  <Icon size={22} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-950">{label}</span>
                  <span className="text-sm text-slate-600">{value}</span>
                </span>
              </a>
            ))}
            <div className="overflow-hidden rounded-lg border border-slate-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d974.2593425754815!2d78.94932568043221!3d12.38042902715789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bace896dd421a59%3A0x976703bca69ba038!2sSt.%20Antony&#39;s%20Matriculation%20Higher%20Secondary%20School!5e0!3m2!1sen!2sin!4v1777707863890!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="St. Antony's Matriculation Higher Secondary School Map"
              />
            </div>
          </div>

          <div className="lg:col-span-2 rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
            {submitted ? (
              <div className="rounded-md bg-emerald-50 p-4 text-center text-emerald-700">Thank you. The admissions team will contact you shortly.</div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="mb-2 block font-medium text-slate-800">Full Name</label>
                  <input type="text" {...register('name')} className={fieldClass} placeholder="Full Name" />
                  {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="mb-2 block font-medium text-slate-800">Email Address</label>
                  <input type="email" {...register('email')} className={fieldClass} placeholder="name@example.com" />
                  {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="mb-2 block font-medium text-slate-800">Phone</label>
                  <input type="tel" {...register('phone')} className={fieldClass} placeholder="+91 9653765234" />
                </div>
                <div>
                  <label className="mb-2 block font-medium text-slate-800">Message</label>
                  <textarea {...register('message')} rows={4} className={`${fieldClass} resize-none`} placeholder="Tell us about your chess goals..." />
                  {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:opacity-50">
                  {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
