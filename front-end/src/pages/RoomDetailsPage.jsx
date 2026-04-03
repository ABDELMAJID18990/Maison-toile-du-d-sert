import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import api from "../services/api";

import { API_BASE_URL, STORAGE_URL } from "../utils/constants";

import Button from "../components/ui/Button";
import BookingForm from "../features/bookings/BookingForm";

import { Wifi, ThermometerSun, UtensilsCrossed, Tv, Wind } from "lucide-react";

function RoomDetailsPage() {
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRoomDetails = async () => {
      try {
        const response = await api.get(`/accommodations/${id}`);
        setRoom(response.data.data);
      } catch (error) {
        setError(error.response?.data?.message || "Erreur de chargement");
      } finally {
        setLoading(false);
      }
    };

    fetchRoomDetails();
  }, [id]);

  // --- Rendu conditionnel ---
  if (loading)
    return (
      <div className="text-center py-20">Chargement de votre oasis...</div>
    );
  if (error)
    return (
      <div className="text-center py-20 text-red-500">Erreur : {error}</div>
    );
  if (!room)
    return <div className="text-center py-20">Chambre introuvable.</div>;

  return (
    <div className="bg-background font-sans pt-32">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* TITRE DE LA PAGE */}
        <div className="mb-12 text-center lg:text-left">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-dark">
            {room.title}
          </h1>
          <p className="text-lg text-gray-500 mt-2">
            Capacité d'accueil : {room.capacity} personnes
          </p>
        </div>

        {/* LA GRILLE ASYMÉTRIQUE */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* --- COLONNE DE GAUCHE (Contenu) --- */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image principale */}
            <div className="rounded-3xl overflow-hidden shadow-2xl h-[60vh]">
              <img
                src={`${STORAGE_URL}/${room.image_url}`}
                alt={room.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description */}
            <div>
              <h2 className="text-3xl font-serif text-dark mb-4">
                À propos de cette suite
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
                {room.description}
              </p>
            </div>
            {/* Équipements (avec nos icônes Lucide) */}
            <div>

              <div>
                <h2 className="text-3xl font-serif text-dark mb-6">
                  Équipements Inclus
                </h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 text-dark">
                  <div className="flex items-center gap-3">
                    <Wifi className="text-primary w-6 h-6" />
                    <span className="font-sans">Wifi Haut Débit</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Wind className="text-primary w-6 h-6" />
                    <span className="font-sans">Climatisation</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ThermometerSun className="text-primary w-6 h-6" />
                    <span className="font-sans">Chauffage</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <UtensilsCrossed className="text-primary w-6 h-6" />
                    <span className="font-sans">Petit Déjeuner Sahraoui</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Tv className="text-primary w-6 h-6" />
                    <span className="font-sans">Télévision Satellite</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- COLONNE DE DROITE (Réservation) --- */}
          <div className="lg:col-span-1">
            {/* La carte flottante ! */}
            <div className="sticky top-32">
              {/* C'est ici qu'on va mettre notre formulaire */}
              <BookingForm
                accommodationId={room.id}
                pricePerNight={room.price_per_night}
                bookedDates={room.booked_dates || []}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoomDetailsPage;
