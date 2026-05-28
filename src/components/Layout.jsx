import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

// ------------------------------------------------------------
// Shared layout for every route. Renders the Navbar at the top,
// the Footer at the bottom, and the active route's page in the
// middle via <Outlet />.
// ------------------------------------------------------------
export default function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
