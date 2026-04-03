import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import toast from "react-hot-toast";

import {
  deleteActivity,
  fetchActivities,
} from "../../features/activities/activitiesSlice";

import ActivityForm from "../../components/admin/ActivityForm";

import LoadingSpinner from "../../components/ui/LoadingSpinner";
import Button from "../../components/ui/Button";

import { STORAGE_URL } from "../../utils/constants";

const AdminActivitiesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(false);

  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.activities);

  useEffect(() => {
    dispatch(fetchActivities());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif font-bold text-dark">
          Gestion des activités
        </h1>
        <Button
          className="bg-primary text-white hover:bg-primary-dark shadow-md"
          onClick={() => {
            setSelectedActivity(null); // On s'assure qu'on est en mode "Création"
            setIsModalOpen(true); // On ouvre la modale
          }}
        >
          + Ajouter une activité
        </Button>
      </div>

      {status === "failed" && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
          Erreur de chargement : {error}
        </div>
      )}

      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
        {/* Affichage du Spinner PENDANT le chargement initial */}
        {status === "loading" && items.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider border-b border-gray-200">
                  <th className="p-4 font-bold">ID</th>
                  <th className="p-4 font-bold">Title</th>
                  <th className="p-4 font-bold">Description</th>
                  <th className="p-4 font-bold">Image</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="p-4 text-gray-500 font-medium">
                      #{item.id}
                    </td>

                    <td className="p-4 font-bold text-primary">{item.title}</td>

                    <td className="p-4 text-sm text-dark">
                      {item.description}
                    </td>

                   
                    <td className="p-4 ">
                      {item.image_url && (
                        <img
                          src={`${STORAGE_URL}/${item.image_url}`}
                          alt={item.title}
                          className="h-10 w-10 object-cover rounded-lg shadow-sm"
                        />
                      )}
                    </td>

                    
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          onClick={() => {
                            setSelectedActivity(item);
                            setIsModalOpen(true);
                          }}
                          className="!bg-primary/10 !text-primary hover:!bg-primary hover:!text-white !py-1.5 !px-4 !text-sm !shadow-none"
                        >
                          Modifier
                        </Button>

                        <Button
                          onClick={() => {
                            if (
                              window.confirm(
                                "Voulez-vous vraiment supprimer cette activité ?",
                              )
                            ) {
                              dispatch(deleteActivity(item.id));
                            }
                          }}
                          className="!bg-red-50 !text-red-600 hover:!bg-red-500 hover:!text-white !py-1.5 !px-4 !text-sm !shadow-none"
                        >
                          Supprimer
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {items.length === 0 && (
              <div className="p-8 text-center text-gray-500 italic">
                Aucune activité trouvée.
              </div>
            )}
          </div>
        )}
      </div>

      {/* --- LA MODALE --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          {/* La boîte blanche du formulaire */}
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[95vh] overflow-y-auto p-6 relative">
            {/* Bouton pour fermer (Croix en haut à droite) */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-dark font-bold text-xl"
            >
              ✕
            </button>
            <h2 className="text-3xl font-serif text-dark mb-6">
              {selectedActivity ? "Modifier l'activité" : "Créer une activité"}
            </h2>

            <ActivityForm
              existingActivity={selectedActivity}
              onClose={() => setIsModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminActivitiesPage;
