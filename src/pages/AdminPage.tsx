import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, Download, Lock, X } from 'lucide-react';
import { COURSES, formatINR, type RegistrationData } from '../types/registration';
import { getRegistrations } from '../utils/registrationStorage';

interface AdminPageProps {
  onBackHome: () => void;
}

const ADMIN_EMAIL = 'admin@chessacc.com';
const ADMIN_PASSWORD = 'Admin@Chessacc';
const fieldClass = 'w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-blue-100';

export const AdminPage = ({ onBackHome }: AdminPageProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [error, setError] = useState('');
  const [registrations, setRegistrations] = useState<RegistrationData[]>([]);

  useEffect(() => {
    if (!isAuthorized) return;

    const refresh = () => setRegistrations(getRegistrations());
    refresh();
    window.addEventListener('storage', refresh);
    window.addEventListener('registrations-updated', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('registrations-updated', refresh);
    };
  }, [isAuthorized]);

  const getCourseName = (courseId: string) =>
    COURSES.find((course) => course.id === courseId)?.name ?? courseId;

  const getPlanName = (courseId: string, planId: string) => {
    const course = COURSES.find((item) => item.id === courseId);
    return course?.plans.find((plan) => plan.id === planId)?.name ?? planId;
  };

  const escapeCSV = (value: string | number | undefined) => {
    const text = String(value ?? '');
    if (text.includes(',') || text.includes('"') || text.includes('\n')) {
      return `"${text.replace(/"/g, '""')}"`;
    }
    return text;
  };

  const downloadExcel = () => {
    if (registrations.length === 0) return;

    const headers = [
      'Submitted At',
      'First Name',
      'Last Name',
      'Email',
      'Phone',
      'Date of Birth',
      'Experience',
      'Current Rating',
      'Course',
      'Plan',
      'Country',
      'City',
      'Payment Status',
      'Payment Amount (INR)',
      'Message',
    ];

    const rows = registrations.map((entry) => [
      new Date(entry.timestamp).toLocaleString(),
      entry.firstName,
      entry.lastName,
      entry.email,
      entry.phone,
      entry.dateOfBirth,
      entry.experienceLevel,
      entry.currentRating ?? '',
      getCourseName(entry.selectedCourse),
      getPlanName(entry.selectedCourse, entry.selectedPlan),
      entry.country,
      entry.city,
      entry.paymentStatus,
      entry.paymentAmount,
      entry.message ?? '',
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCSV(cell)).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const onLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAuthorized(true);
      setError('');
      return;
    }
    setError('Invalid admin credentials.');
  };

  if (!isAuthorized) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-lg">
          <div className="mb-8 flex items-center justify-between">
            <button className="btn-secondary" onClick={onBackHome}>
              <ArrowLeft size={18} /> Back
            </button>
            <button className="rounded-md p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-900" onClick={onBackHome} aria-label="Close admin">
              <X size={22} />
            </button>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-blue-50 text-brand">
              <Lock size={22} />
            </div>
            <h1 className="text-3xl font-bold text-slate-950">Admin Login</h1>
            <p className="mt-2 text-sm text-slate-600">This page is only available through the direct admin URL.</p>
            <form className="mt-6 space-y-3" onSubmit={onLogin}>
              <input type="email" required placeholder="Admin Email" value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} />
              <input type="password" required placeholder="Admin Password" value={password} onChange={(e) => setPassword(e.target.value)} className={fieldClass} />
              {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
              <button type="submit" className="btn-primary w-full">Login</button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Admin</p>
            <h1 className="text-3xl font-bold text-slate-950">Submitted Forms</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={downloadExcel}
              className="btn-primary"
              disabled={registrations.length === 0}
            >
              <Download size={18} /> Download Excel
            </button>
            <button onClick={onBackHome} className="btn-secondary">
              <ArrowLeft size={18} /> Back
            </button>
          </div>
        </div>
        {registrations.length === 0 && <p className="rounded-lg border border-slate-200 bg-white p-6 text-slate-600">No registrations submitted yet.</p>}
        <div className="grid gap-4 lg:grid-cols-2">
          {registrations.map((entry) => (
            <article key={entry.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-950">{entry.firstName} {entry.lastName}</h2>
                  <p className="text-sm text-slate-500">Submitted: {new Date(entry.timestamp).toLocaleString()}</p>
                </div>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase text-amber-700">{entry.paymentStatus}</span>
              </div>
              <div className="grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                <p><strong>Email:</strong> {entry.email}</p>
                <p><strong>Phone:</strong> {entry.phone}</p>
                <p><strong>DOB:</strong> {entry.dateOfBirth}</p>
                <p><strong>Experience:</strong> {entry.experienceLevel}</p>
                <p><strong>Rating:</strong> {entry.currentRating ?? 'N/A'}</p>
                <p><strong>Amount:</strong> {formatINR(entry.paymentAmount)}</p>
                <p><strong>Course:</strong> {entry.selectedCourse}</p>
                <p><strong>Plan:</strong> {entry.selectedPlan}</p>
                <p className="sm:col-span-2"><strong>Location:</strong> {entry.city}, {entry.country}</p>
                {entry.message && <p className="sm:col-span-2"><strong>Message:</strong> {entry.message}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
