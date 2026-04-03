import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  updateAccommodation,
  addAccommodation,
} from "../../features/rooms/accommodationsSlice";

import toast from "react-hot-toast";

import Input from "../ui/Input";
import Button from "../ui/Button";

const AccommodationForm = ({ existingRoom = null, onClose }) => {
  const dispatch = useDispatch();
  const { status } = useSelector((state) => state.accommodations);

  const [formData, setFormData] = useState({
    title: "",
    price_per_night: "",
    capacity: "",
    description: "",
    is_available: true,
  });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (existingRoom) {
      setFormData({
        title: existingRoom.title,
        price_per_night: existingRoom.price_per_night,
        capacity: existingRoom.capacity,
        description: existingRoom.description,
        is_available: existingRoom.is_available,
      });
    }
  }, [existingRoom]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.entries(formData).forEach(([cle, valeur]) => {
      data.append(cle, valeur);
    });

    if (imageFile) data.append("image_url", imageFile);

    
    try {
      if (existingRoom) {
        data.append("_method", "PUT");

        await dispatch(
          updateAccommodation({ id: existingRoom.id, formData: data }),
        ).unwrap();
        toast.success("Logement modifié avec succès !");
      } else {
        await dispatch(addAccommodation(data)).unwrap();
        toast.success("Logement créé avec succès !");

        // Fermer le formulaire après succès
      }
      onClose();
    } catch (error) {
      toast.error(error || "Une erreur est survenue lors de la sauvegarde.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-dark mb-1">
          Titre de la suite
        </label>
        <Input
          type="text"
          name="title"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark mb-1">
            Prix par nuit (€)
          </label>
          <Input
            type="number"
            name="price_per_night"
            required
            min="0"
            value={formData.price_per_night}
            onChange={(e) =>
              setFormData({ ...formData, price_per_night: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dark mb-1">
            Capacité (pers.)
          </label>
          <Input
            type="number"
            name="capacity"
            required
            min="1"
            value={formData.capacity}
            onChange={(e) =>
              setFormData({ ...formData, capacity: e.target.value })
            }
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-dark mb-1">
          Description complète
        </label>
        <textarea
          name="description"
          required
          rows="3"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          className="w-full bg-background border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none resize-none"
        />
      </div>

        

         <div>
        <label className="block text-sm font-medium text-dark mb-1">
          Image du logement
        </label>
        <Input
          type="file"
          name="image"
          accept="image/*"
          required={!existingRoom}
          onChange={(e) => setImageFile(e.target.files[0])}
          className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
        />
      </div>

      {/* Toggle Disponibilité */}
      <div className="pt-2"> 
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="is_available"
            checked={formData.is_available === 1 || formData.is_available === true}
            onChange={(e) =>
              setFormData({
                ...formData,
                is_available: e.target.checked ? 1 : 0,
              })
            }
            className="w-5 h-5 accent-primary focus:ring-primary border-gray-300 rounded cursor-pointer"
          />
          <span className="text-sm font-medium text-dark">
            Logement disponible à la réservation
          </span>
        </label>
      </div>

      {/* Zone des Boutons */}
      <div className="pt-4 flex justify-end items-center gap-4">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-gray-500 font-medium rounded-xl hover:bg-gray-100 hover:text-dark transition-colors"
        >
          Annuler
        </button>
        
        <Button
          type="submit"
          disabled={status === "loading"}
          className="bg-primary text-white hover:bg-primary-dark px-8 shadow-md"
        >
          {status === "loading"
            ? "Enregistrement..."
            : existingRoom
              ? "Enregistrer les modifications"
              : "Créer le logement"}
        </Button>
      </div>
    </form>
  );
};

export default AccommodationForm;
