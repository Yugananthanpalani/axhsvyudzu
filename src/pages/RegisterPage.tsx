import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import { COURSES, formatINR, type RegistrationData } from '../types/registration';
import { saveRegistration } from '../utils/registrationStorage';

interface RegisterPageProps {
  onBackHome: () => void;
}

type FormState = Omit<RegistrationData, 'id' | 'timestamp' | 'paymentStatus' | 'paymentAmount'>;

const fieldClass = 'w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-blue-100';

const initialState: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  experienceLevel: 'beginner',
  currentRating: undefined,
  selectedCourse: COURSES[0].id,
  selectedPlan: COURSES[0].plans[0].id,
  country: 'India',
  city: '',
  message: '',
};

export const RegisterPage = ({ onBackHome }: RegisterPageProps) => {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const selectedCourse = useMemo(
    () => COURSES.find((course) => course.id === form.selectedCourse) ?? COURSES[0],
    [form.selectedCourse],
  );
  const selectedPlan = useMemo(
    () => selectedCourse.plans.find((plan) => plan.id === form.selectedPlan) ?? selectedCourse.plans[0],
    [selectedCourse, form.selectedPlan],
  );

  const onInputChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onCourseChange = (courseId: string) => {
    const course = COURSES.find((item) => item.id === courseId) ?? COURSES[0];
    setForm((prev) => ({ ...prev, selectedCourse: courseId, selectedPlan: course.plans[0].id }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveRegistration({
      ...form,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      paymentStatus: 'pending',
      paymentAmount: selectedPlan.price,
      currentRating: form.currentRating ? Number(form.currentRating) : undefined,
    });
    setSubmitted(true);
    setForm(initialState);
  };

  return (
    <section className="fixed inset-0 bg-slate-50 px-4 py-6 sm:px-6 lg:px-8 flex flex-col">
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col min-h-0">
        <div className="mb-6 flex items-center justify-between gap-4 shrink-0">
          <h1 className="text-2xl font-bold text-slate-900">Registration</h1>
          <button className="rounded-md p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-900" onClick={onBackHome} aria-label="Close registration">
            <X size={22} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 flex-1 min-h-0 items-center">
          <motion.img
            src="/logo.png"
            alt="Logo"
            className="w-full max-h-[80vh] object-contain hidden lg:block"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          <form onSubmit={onSubmit} className="grid gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 overflow-y-auto h-full content-start pb-12">
            <input required name="firstName" value={form.firstName} onChange={onInputChange} placeholder="First Name" className={fieldClass} />
            <input required name="lastName" value={form.lastName} onChange={onInputChange} placeholder="Last Name" className={fieldClass} />
            <input required type="email" name="email" value={form.email} onChange={onInputChange} placeholder="Email" className={fieldClass} />
            <input required name="phone" value={form.phone} onChange={onInputChange} placeholder="Phone" className={fieldClass} />
            <input required type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={onInputChange} className={fieldClass} />
            <select name="experienceLevel" value={form.experienceLevel} onChange={onInputChange} className={fieldClass}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="master">Master</option>
            </select>
            <input type="number" name="currentRating" value={form.currentRating ?? ''} onChange={onInputChange} placeholder="Current Rating (optional)" className={fieldClass} />
            <select value={form.selectedCourse} onChange={(e) => onCourseChange(e.target.value)} className={fieldClass}>
              {COURSES.map((course) => (
                <option key={course.id} value={course.id}>{course.name}</option>
              ))}
            </select>
            <select name="selectedPlan" value={form.selectedPlan} onChange={onInputChange} className={`${fieldClass} sm:col-span-2`}>
              {selectedCourse.plans.map((plan) => (
                <option key={plan.id} value={plan.id}>{plan.name} ({plan.duration}) - {formatINR(plan.price)}</option>
              ))}
            </select>
            <input required name="country" value={form.country} onChange={onInputChange} placeholder="Country" className={fieldClass} />
            <input required name="city" value={form.city} onChange={onInputChange} placeholder="City" className={fieldClass} />
            <textarea name="message" value={form.message ?? ''} onChange={onInputChange} placeholder="Any additional details..." className={`${fieldClass} min-h-28 sm:col-span-2`} />
            <div className="rounded-md border border-blue-100 bg-blue-50 p-4 sm:col-span-2">
              <p className="text-sm font-medium text-slate-600">Selected Plan Price</p>
              <p className="text-2xl font-bold text-brand">{formatINR(selectedPlan.price)}</p>
              <p className="text-sm text-slate-500">Payment status will be saved as pending.</p>
            </div>
            <button type="submit" className="btn-primary sm:col-span-2">Submit Registration Form</button>
            {submitted && <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700 sm:col-span-2">Form submitted successfully. Admin can access this entry through the admin URL.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};
