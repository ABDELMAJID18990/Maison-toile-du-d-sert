import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { logout } from "../../features/auth/authSlice";
import Button from "../ui/Button";
import Footer from "./Footer";

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    setIsMobileMenuOpen(false);
  };

  // ✅ FIX : Throttle + seuil pour éviter les re-renders constants
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const shouldBeScrolled = window.scrollY > 50; // Seuil de 50px
          if (shouldBeScrolled !== scrolled) {
            setScrolled(shouldBeScrolled);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  // Fermer le menu mobile lors du changement de page
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isSolid = scrolled || !isHomePage;

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Chambres", path: "/rooms" },
    { name: "Activités", path: "/activities" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* NAVBAR FIXE */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          isSolid
            ? "bg-white/95 backdrop-blur-md shadow-md py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
          {/* LOGO */}
          <Link
            to="/"
            className={`text-xl md:text-2xl font-serif font-bold tracking-wide relative z-[60] transition-colors duration-300 ${
              isSolid || isMobileMenuOpen ? "text-primary" : "text-white"
            }`}
          >
            Maison Étoile du Désert
          </Link>

          {/* MENU DESKTOP */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className={`font-sans font-medium hover:text-primary transition-colors duration-200 ${
                      isSolid ? "text-dark" : "text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div
              className={`h-6 w-px transition-colors duration-300 ${
                isSolid ? "bg-gray-300" : "bg-white/40"
              }`}
            />

            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/mes-reservations"
                    className={`font-sans font-medium hover:text-primary transition-colors duration-200 ${
                      isSolid ? "text-dark" : "text-white"
                    }`}
                  >
                    Mes Réservations
                  </Link>
                  <Button
                    onClick={handleLogout}
                    className="bg-primary !px-5 !py-2 !text-sm !shadow-none hover:bg-primary/90"
                  >
                    Déconnexion
                  </Button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="bg-primary text-white font-sans font-bold text-sm px-6 py-2.5 rounded-full shadow-lg hover:bg-primary/90 transition-all duration-200 hover:shadow-xl"
                >
                  Réserver
                </Link>
              )}
            </div>
          </div>

          {/* BOUTON BURGER MOBILE */}
          <button
            className={`md:hidden relative z-[60] focus:outline-none transition-colors duration-300 ${
              isSolid || isMobileMenuOpen ? "text-primary" : "text-white"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* MENU MOBILE FULLSCREEN */}
      <div
        className={`md:hidden fixed inset-0 w-full h-full bg-background z-40 flex flex-col justify-center items-center transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-3xl font-serif text-dark hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </Link>
            </li>
          ))}

          {isAuthenticated && (
            <li>
              <Link
                to="/mes-reservations"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-3xl font-serif text-primary hover:text-primary/80 transition-colors duration-200"
              >
                Mes Réservations
              </Link>
            </li>
          )}
        </ul>

        <div className="mt-12 w-full px-12">
          {isAuthenticated ? (
            <Button onClick={handleLogout} className="w-full !py-4 !text-lg">
              Déconnexion
            </Button>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-center w-full bg-primary text-white font-bold text-lg py-4 rounded-full shadow-lg hover:bg-primary/90 transition-colors duration-200"
            >
              Réserver Maintenant
            </Link>
          )}
        </div>
      </div>

      {/* CONTENU DE L'APP */}
      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default Navbar;