import { CheckCircle2 } from 'lucide-react';

const monthlyPlans = [
  {
    name: 'Starter',
    price: '₹1,999/mo',
    description: 'Perfect for beginners building fundamentals.',
    features: ['2 live classes per week', 'Basic tactics workbook', 'Monthly progress report'],
  },
  {
    name: 'Pro',
    price: '₹3,999/mo',
    description: 'For improving players preparing for tournaments.',
    features: ['4 live classes per week', 'Opening + endgame modules', 'Bi-weekly game review'],
    highlighted: true,
  },
  {
    name: 'Elite',
    price: '₹6,999/mo',
    description: 'High-performance coaching for serious competitors.',
    features: ['6 live classes per week', '1:1 mentor session monthly', 'Advanced tournament prep'],
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-950">Monthly Plans</h2>
          <p className="text-slate-600">Choose the plan that matches your training intensity.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {monthlyPlans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-xl border p-6 shadow-sm ${
                plan.highlighted ? 'border-brand bg-blue-50/30' : 'border-slate-200 bg-slate-50'
              }`}
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">{plan.name}</p>
              <p className="mt-2 text-3xl font-bold text-slate-950">{plan.price}</p>
              <p className="mt-3 text-sm text-slate-600">{plan.description}</p>
              <div className="mt-5 grid gap-2 text-sm text-slate-700">
                {plan.features.map((feature) => (
                  <span key={feature} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-emerald-600" />
                    {feature}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
