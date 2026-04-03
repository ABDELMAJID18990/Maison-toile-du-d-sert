import React, { useEffect, useState } from "react";
import { deleteAccommodation, fetchAccommodations } from "../../features/rooms/accommodationsSlice";
import { useSelector, useDispatch } from "react-redux";
import AccommodationForm from "../../components/admin/AccommodationForm";
import toast from "react-hot-toast";

import LoadingSpinner from '../../components/ui/LoadingSpinner';
import Button from "../../components/ui/Button";

import { STORAGE_URL } from '../../utils/constants';

const AdminAccommodationsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(false);

  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.accommodations);

  useEffect(() => {
    dispatch(fetchAccommodations());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif font-bold text-dark">
          Gestion des logements
        </h1>
        <Button
          className="bg-primary text-white hover:bg-primary-dark shadow-md"
          onClick={() => {
            setSelectedRoom(null); // On s'assure qu'on est en mode "Création"
            setIsModalOpen(true); // On ouvre la modale
          }}
        >
          + Ajouter un logement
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
                  <th className="p-4 font-bold">Price Per Night</th>
                  <th className="p-4 font-bold">Capacity</th>
                  <th className="p-4 font-bold">Image</th>
                  <th className="p-4 font-bold">Disponibilité</th>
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

                    <td className="p-4 font-bold text-primary">
                      {item.price_per_night}€
                    </td>
                    <td className="p-4 font-bold text-primary">
                      {item.capacity} pers.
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

                    <td className="p-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${item.is_available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                      >
                        {item.is_available ? "Disponible" : "Occupé"}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        
                            <Button
                            onClick={() => {
                                setSelectedRoom(item);
                                setIsModalOpen(true);
                            }}
                            className="!bg-primary/10 !text-primary hover:!bg-primary hover:!text-white !py-1.5 !px-4 !text-sm !shadow-none"
                            >Modifier</Button>

                            <Button 
                            onClick={() => {
                                if(window.confirm('Voulez-vous vraiment supprimer ce logement ?')){
                                    dispatch(deleteAccommodation(item.id))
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
                Aucun logement trouvé.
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
              {selectedRoom ? "Modifier le logement" : "Créer un logement"}
            </h2>

            <AccommodationForm
              existingRoom={selectedRoom}
              onClose={() => setIsModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAccommodationsPage;
