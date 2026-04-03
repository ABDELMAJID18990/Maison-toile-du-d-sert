import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchActivities } from "../features/activities/activitiesSlice";
import { STORAGE_URL } from "../utils/constants";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ActivityCard from "../components/shared/ActivityCard";

const ActivitiesPage = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.activities);

  useEffect(() => {
    if (status === "idle") dispatch(fetchActivities());
  }, [dispatch]);

  // Numéro WhatsApp du gérant
  const whatsappNumber = "212630518984";

  return (
    <div className="bg-background min-h-screen pt-24 font-sans pb-20">
      {/* En-tête de la page */}
      <div className="container mx-auto px-4 text-center mb-16">
        <h1 className="text-5xl font-serif font-bold text-dark mb-4">
          Vivez le Désert
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          De l'adrénaline en quad à la sérénité d'une balade à dos de dromadaire
          au coucher du soleil. Découvrez nos expériences inoubliables.
        </p>
      </div>

      {/* Gestion des états */}
      {status === "loading" && <LoadingSpinner />}
      {status === "failed" && (
        <div className="text-center text-red-500">Erreur : {error}</div>
      )}

      {/* Grille des activités */}
      {status === "succeeded" && (
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* --- EXERCICE 5 : Boucler sur les activités --- */}
          {/* Fais un .map() sur 'items' pour afficher chaque activité */}
          {items.map((activity) => (
            
            <ActivityCard
              key={activity.id}
              activity={activity}
            />

          ))}
        </div>
      )}
    </div>
  );
};

export default ActivitiesPage;
