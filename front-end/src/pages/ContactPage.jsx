import React from "react";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

const ContactPage = () => {
  const whatsappNumber = "212630518984"; // Ton numéro
  const whatsappMessage =
    "Bonjour Maison Étoile, je souhaite avoir des renseignements.";

  return (
    <div className="bg-background min-h-screen pt-32 pb-20 font-sans">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* EN-TÊTE */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold text-dark mb-4">
            Contactez-nous
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Une question sur votre futur séjour ? Une demande spéciale ? Notre
            équipe est à votre disposition pour vous aider à préparer votre
            voyage dans le désert.
          </p>
        </div>

        {/* CONTENU (2 Colonnes) */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          {/* COLONNE GAUCHE : Infos */}
          <div className="lg:w-1/3 bg-dark text-white p-10 md:p-12 flex flex-col justify-between relative overflow-hidden">
            {/* Décoration de fond (Cercle doré) */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <h3 className="text-3xl font-serif text-primary mb-8">
                Nos Coordonnées
              </h3>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Adresse</h4>
                    <p className="text-white/70 mt-1">
                      KSAR Hassi Labied
                      <br />
                      Merzouga, Maroc
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-primary w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Téléphone</h4>
                    <p className="text-white/70 mt-1">+212 6 30 51 89 84</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="text-primary w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Email</h4>
                    <p className="text-white/70 mt-1">
                      etoiledusahra@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bouton WhatsApp */}
            <div className="relative z-10 mt-16">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white font-bold py-4 rounded-xl hover:bg-[#1ebe57] transition-colors shadow-lg"
              >
                <MessageCircle w={24} h={24} />
                Discuter sur WhatsApp
              </a>
            </div>
          </div>

          {/* COLONNE DROITE : Carte / Image */}
          <div className="lg:w-2/3 min-h-[400px] lg:min-h-full relative bg-gray-200">
            {/* 
              Idéalement, tu mets un iframe Google Maps ici. 
              Pour l'instant, on met une belle image de localisation.
            */}
            <img
              src="https://images.unsplash.com/photo-1489524097010-062e21b7a2d3" // Image de carte/désert
              alt="Localisation"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
