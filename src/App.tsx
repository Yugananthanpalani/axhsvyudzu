import { useEffect, useState } from 'react';
import './App.css';
import {
  Navbar,
  Hero,
  About,
  Features,
  Pricing,
  Stats,
  Testimonials,
  Contact,
  Footer,
} from './components';
import { RegisterPage } from './pages/RegisterPage';
import { AdminPage } from './pages/AdminPage';

type Route = 'home' | 'register' | 'admin';

const getRouteFromHash = (): Route => {
  const route = window.location.hash.replace('#', '').toLowerCase();
  if (route === '/register') return 'register';
  if (route === '/admin') return 'admin';
  return 'home';
};

const navigateTo = (route: Route) => {
  if (route === 'home') {
    window.location.hash = '/';
    return;
  }
  window.location.hash = `/${route}`;
};

function HomePage() {
  return (
    <>
      <Navbar isHome onJoinNow={() => navigateTo('register')} />
      <Hero onJoinNow={() => navigateTo('register')} />
      <About />
      <Features />
      <Pricing />
      <Stats />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

function App() {
  const [route, setRoute] = useState<Route>(getRouteFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <main className="bg-slate-50 text-slate-900 min-h-screen">
      {route === 'home' && <HomePage />}
      {route === 'register' && (
        <RegisterPage onBackHome={() => navigateTo('home')} />
      )}
      {route === 'admin' && <AdminPage onBackHome={() => navigateTo('home')} />}
    </main>
  );
}

export default App;
