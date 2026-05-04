export interface RegistrationData {
  id: string;
  timestamp: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced' | 'master';
  currentRating?: number;
  selectedCourse: string;
  selectedPlan: string;
  country: string;
  city: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  paymentAmount: number;
  message?: string;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  icon: string;
  plans: Plan[];
}

export interface Plan {
  id: string;
  name: string;
  duration: string;
  price: number;
  features: string[];
}

export const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const COURSES: Course[] = [
  {
    id: 'beginner',
    name: 'Beginner Chess Fundamentals',
    description: 'Build a confident foundation with rules, tactics, checkmates, and disciplined practice.',
    icon: 'B',
    plans: [
      {
        id: 'beginner-1m',
        name: '1 Month',
        duration: '1 month',
        price: 2499,
        features: ['4 live classes', 'Unlimited puzzles', 'Email support', 'Access to materials'],
      },
      {
        id: 'beginner-3m',
        name: '3 Months',
        duration: '3 months',
        price: 6999,
        features: ['12 live classes', 'Unlimited puzzles', 'Email support', 'Access to materials', 'One 1-on-1 session'],
      },
      {
        id: 'beginner-6m',
        name: '6 Months',
        duration: '6 months',
        price: 12999,
        features: ['24 live classes', 'Unlimited puzzles', 'Priority email support', 'Access to materials', 'Four 1-on-1 sessions'],
      },
    ],
  },
  {
    id: 'intermediate',
    name: 'Intermediate Strategy & Tactics',
    description: 'Improve calculation, positional understanding, middlegame plans, and game review habits.',
    icon: 'I',
    plans: [
      {
        id: 'intermediate-1m',
        name: '1 Month',
        duration: '1 month',
        price: 3999,
        features: ['8 live classes', 'Unlimited puzzles', 'Email support', 'Game analysis'],
      },
      {
        id: 'intermediate-3m',
        name: '3 Months',
        duration: '3 months',
        price: 10999,
        features: ['24 live classes', 'Unlimited puzzles', 'Email support', 'Game analysis', 'Two 1-on-1 sessions'],
      },
      {
        id: 'intermediate-6m',
        name: '6 Months',
        duration: '6 months',
        price: 20999,
        features: ['48 live classes', 'Unlimited puzzles', 'Priority support', 'Game analysis', 'Eight 1-on-1 sessions'],
      },
    ],
  },
  {
    id: 'advanced',
    name: 'Advanced Opening Preparation',
    description: 'Prepare structured repertoires, analyze model games, and sharpen tournament decision-making.',
    icon: 'A',
    plans: [
      {
        id: 'advanced-1m',
        name: '1 Month',
        duration: '1 month',
        price: 6999,
        features: ['12 live classes', 'Opening database', 'Email support', 'Personal coach'],
      },
      {
        id: 'advanced-3m',
        name: '3 Months',
        duration: '3 months',
        price: 16999,
        features: ['36 live classes', 'Opening database', 'Priority support', 'Four coaching sessions'],
      },
      {
        id: 'advanced-6m',
        name: '6 Months',
        duration: '6 months',
        price: 32999,
        features: ['72 live classes', 'Opening database', '24/7 support', 'Weekly coaching sessions'],
      },
    ],
  },
  {
    id: 'master',
    name: 'Master Tournament Preparation',
    description: 'Elite coaching for competitive players preparing for rated events and championship formats.',
    icon: 'M',
    plans: [
      {
        id: 'master-3m',
        name: '3 Months',
        duration: '3 months',
        price: 32999,
        features: ['Unlimited live classes', 'Elite opening prep', 'Dedicated coach', 'Weekly analysis sessions'],
      },
      {
        id: 'master-6m',
        name: '6 Months',
        duration: '6 months',
        price: 57999,
        features: ['Unlimited live classes', 'Elite opening prep', 'Personal mentor', 'Bi-weekly analysis', 'Tournament support'],
      },
      {
        id: 'master-12m',
        name: '12 Months',
        duration: '12 months',
        price: 99999,
        features: ['Unlimited everything', 'Personal mentor', 'Tournament planning', 'Custom training plans', 'Career guidance'],
      },
    ],
  },
];

