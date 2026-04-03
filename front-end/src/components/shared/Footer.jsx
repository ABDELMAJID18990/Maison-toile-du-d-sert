import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Music2, Mail, Phone, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white/70  py-16 px-8">
      <div className="container mx-auto">
        {/* Grille principale du footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* COLONNE 1 : Logo & Slogan */}
          <div>
            <h3 className="font-serif text-3xl font-bold text-primary tracking-widest">
              Maison Étoile du Désert
            </h3>
            <p className="mt-4 text-white/70">
              Votre oasis de luxe au cœur du désert.
            </p>
          </div>

          {/* COLONNE 2 : Liens de Navigation */}
          <div>
            <h4 className="font-sans font-bold text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-white/70 hover:text-primary transition-colors duration-300"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to="/rooms"
                  className="text-white/70 hover:text-primary transition-colors duration-300"
                >
                  Nos Chambres
                </Link>
              </li>
              <li>
                <Link
                  to="/activities"
                  className="text-white/70 hover:text-primary transition-colors duration-300"
                >
                  Activités Désert
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-white/70 hover:text-primary transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* COLONNE 3 : Contact & Réseaux Sociaux */}
          <div>
            <h4 className="font-sans font-bold text-white uppercase tracking-wider">
              Contactez-nous
            </h4>
            <div className="mt-4 space-y-3">
              <p className="flex items-center justify-center md:justify-start gap-3 text-white/70">
                <Mail size={18} className="text-primary" />{" "}
                etoiledusahra@gmail.com
              </p>
              <p className="flex items-center justify-center md:justify-start gap-3 text-white/70">
                <Phone size={18} className="text-primary" /> +212 6 30 51 89 84
              </p>
            </div>

            <div className="mt-6 flex justify-center md:justify-start gap-4">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
              >
                <Music2 size={24} />
              </a>
            </div>
          </div>
          
        </div>

        {/* Ligne de séparation et Copyright */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
          <p>
            &copy; {new Date().getFullYear()} Maison Étoile du Désert. Tous
            droits réservés.
          </p>

          {/* Credit moved here for better balance */}
          <p className="mt-4 md:mt-0">
            Développé avec{" "}
            <Heart
              size={12}
              className="text-red-500 fill-red-500 inline animate-pulse"
            />
            {"  "}
            par{"  "}
            <a
              href="https://www.linkedin.com/in/abdelmajid-el-ainousi"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-white underline underline-offset-4"
            >
              Abdelmajid El ainousi
            </a>
          </p>
        </div>
      </div>
      {/* </div> */}
    </footer>
  );
};

export default Footer;
