export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white" id="footer">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-lg font-bold text-slate-950">Grandmaster Chess Academy</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Professional chess coaching, tournament preparation, and structured academy admissions for every level.
            </p>
            <p className="mt-4 text-sm text-slate-600">Email: admin@chessacc.com</p>
            <p className="text-sm text-slate-600">Phone: +91 9653765234</p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Quick Links</p>
            <div className="mt-4 grid gap-2 text-sm">
              <a href="#home" className="text-slate-600 hover:text-brand transition-colors">Home</a>
              <a href="#about" className="text-slate-600 hover:text-brand transition-colors">About</a>
              <a href="#features" className="text-slate-600 hover:text-brand transition-colors">Features</a>
              <a href="#pricing" className="text-slate-600 hover:text-brand transition-colors">Plans</a>
              <a href="#contact" className="text-slate-600 hover:text-brand transition-colors">Contact</a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-5 text-sm text-slate-500">
          Copyright {currentYear} Grandmaster Chess Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
