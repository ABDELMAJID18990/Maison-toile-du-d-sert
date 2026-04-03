import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  updateActivity,
  addActivity,
} from "../../features/activities/activitiesSlice";

import toast from "react-hot-toast";

import Input from "../ui/Input";
import Button from "../ui/Button";

const ActivityForm = ({ existingActivity = null, onClose }) => {
  const dispatch = useDispatch();
  const { status } = useSelector((state) => state.activities);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (existingActivity) {
      setFormData({
        title: existingActivity.title,
        description: existingActivity.description,
      });
    }
  }, [existingActivity]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.entries(formData).forEach(([cle, valeur]) => {
      data.append(cle, valeur);
    });

    if (imageFile) data.append("image_url", imageFile);

    try {
      if (existingActivity) {
        data.append("_method", "PUT");

        await dispatch(
          updateActivity({ id: existingActivity.id, formData: data }),
        ).unwrap();

        toast.success("Activitié modifié avec succès !");

      } else {

        await dispatch(addActivity(data)).unwrap();
        toast.success("Activitié créé avec succès !");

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
          Titre de l'activité
        </label>
        <Input
          type="text"
          name="title"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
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
          Image d'activité {existingActivity ? "(Laisser vide pour conserver l'image actuelle)" : ""}
        </label>
        <Input
          type="file"
          name="image"
          accept="image/*"
          required={!existingActivity}
          onChange={(e) => setImageFile(e.target.files[0])}
          className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
        />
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
            : existingActivity
              ? "Enregistrer les modifications"
              : "Créer l'activité"}
        </Button>
      </div>
    </form>
  );
};

export default ActivityForm;
