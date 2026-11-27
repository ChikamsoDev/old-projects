import { Outlet } from 'react-router-dom';

import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';

export function AppLayout() {
  return (
    <div className="app-shell">
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to content
      </a>
      <Navbar />
      <main
        id="main-content"
        className="app-main"
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
