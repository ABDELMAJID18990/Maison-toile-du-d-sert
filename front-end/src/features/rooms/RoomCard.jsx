import React from "react";
import { Link } from "react-router-dom";
import Button from '../../components/ui/Button';

import { STORAGE_URL } from '../../utils/constants';


const RoomCard = ({ id, title, price_per_night, image, capacity }) => {
  
  // Astuce : Si l'image vient de Laravel "storage", il faut peut-être ajouter l'URL de base.
  // Pour l'instant, on suppose que l'API renvoie une URL complète.


  return (
    // rounded-2xl pour le côté organique
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
      
      {/* Container Image avec effet de zoom au survol */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={`${STORAGE_URL}/${image}` || "https://via.placeholder.com/400"}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        {/* Badge de capacité en haut à droite */}
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-xl text-dark font-serif shadow-md">
          <span className="font-bold text-lg">{Number(price_per_night).toFixed(2)}€</span> <span className="text-xs">/ nuit</span>
        </div>
      </div>

      {/* Contenu Texte */}
      <div className="p-6 flex flex-col flex-growp-6">
         <div className="flex justify-between items-start mb-4">
           <h3 className="text-2xl font-serif font-bold text-dark group-hover:text-primary transition-colors">
            {title}
           </h3>
           <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">👥 {capacity}</span>
        </div>

        <div className="mt-auto">
          {/* Un bouton "Voir" discret */}            
          <Link to={`/chambres/${id}`} className="block w-full text-center bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary-dark transition-colors">
                Voir disponibilités
            </Link>
        </div>
      </div>
    </div>
  );
}

// PARTIE 2 : Le Skeleton (Fantôme de chargement)
export const RoomCardSkeleton = () => {
  return (
    // animate-pulse crée l'effet de clignotement
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 animate-pulse">
      {/* Carré gris pour l'image */}
      <div className="h-64 bg-gray-200"></div>

      {/* Lignes grises pour le texte */}
      <div className="p-6 space-y-4">
        <div className="h-6 bg-gray-200 rounded w-3/4"></div>
        <div className="flex justify-between items-end">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(RoomCard); // ✅ Évite les re-renders inutiles
