import React from "react";
import { STORAGE_URL } from "../../utils/constants";

const ActivityCard = ({ activity }) => {
    const whatsappNumber = "212630518984"; // Constante locale
  const whatsappMessage = `Bonjour, je souhaite réserver l'activité : ${activity.title}.`;
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="group bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full">
      {/* Image avec prix */}
      <div className="relative h-64 overflow-hidden flex-shrink-0">
        <img
          src={`${STORAGE_URL}/${activity.image_url}`}
          alt={activity.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-md">
          <span className="text-primary font-bold text-lg">{activity.price}€</span>
        </div>
      </div>

      {/* Contenu - flex-grow pour pousser le bouton en bas */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-dark mb-3 font-playfair">
          {activity.title}
        </h3>
        <p className="text-gray-600 mb-6 flex-grow">
          {activity.description}
        </p>

        {/* Bouton collé en bas */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-xl text-center transition-colors duration-300 mt-auto"
        >
          Réserver via WhatsApp
        </a>
      </div>
    </div>
  );
};

export default React.memo(ActivityCard); 
