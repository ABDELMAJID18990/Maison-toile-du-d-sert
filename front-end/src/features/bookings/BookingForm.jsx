import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { createBooking } from "./bookingsSlice";

import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

// Librairie de Calendrier et ses styles CSS obligatoires
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

// parseISO : Transforme '2026-03-01' en un vrai objet Date.
// eachDayOfInterval : Prend un début et une fin, et te crache tous les jours entre les deux !
import { format, eachDayOfInterval, parseISO } from "date-fns";

function BookingForm({ accommodationId, pricePerNight, bookedDates }) {
  const dispatch = useDispatch();

  // 1. On récupère l'utilisateur connecté (s'il y en a un) pour pré-remplir le formulaire !
  const { user } = useSelector((state) => state.auth);

  const { status } = useSelector((state) => state.bookings); // Pour le bouton loading

  const [clientInfo, setClientInfo] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    special_requests: "",
  });

  const [dateRange, setDateRange] = useState([
    { startDate: new Date(), endDate: new Date(), key: "selection" },
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setClientInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const diffInMs = dateRange[0].endDate - dateRange[0].startDate;

  const days = Math.ceil(diffInMs / (1000 * 60 * 60 * 24)) || 1;
  const totalPrice = days * pricePerNight;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // On prépare le gros objet attendu par Laravel
    const payload = {
      accommodation_id: accommodationId,
      check_in_date: format(dateRange[0].startDate, "yyyy-MM-dd"),
      check_out_date: format(dateRange[0].endDate, "yyyy-MM-dd"),
      client_name: clientInfo.name,
      client_email: clientInfo.email,
      client_phone: clientInfo.phone,
      special_requests: clientInfo.special_requests,
    };

    try {
      await dispatch(createBooking(payload)).unwrap();
      toast.success("Réservation confirmée !");

      setClientInfo({
        name: user?.name || "",
        email: user?.email || "",
        phone: "",
        special_requests: "",
      });
      setDateRange([
        { startDate: new Date(), endDate: new Date(), key: "selection" },
      ]);
    } catch (err) {
      toast.error(err.message || "Erreur lors de la réservation");
    }
  };

  const getDisabledDates = (reservations) => {
    if (!reservations || reservations.length === 0) return [];

    return reservations.flatMap((reservation) => {
      return eachDayOfInterval({
        start: parseISO(reservation.check_in_date),
        end: parseISO(reservation.check_out_date),
      });
    });
  };

  const disabledDates = getDisabledDates(bookedDates);
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 font-sans"
    >
      {/* Prix */}
      <div className="text-center mb-6">
        <span className="text-4xl font-serif font-bold text-dark">
          {pricePerNight}€
        </span>
        <span className="text-sm text-gray-500"> / nuit</span>
      </div>

      {/* Calendrier */}
      <div className="mb-4">
        <label className="block text-sm font-bold text-dark mb-2">
          Sélectionnez vos dates
        </label>
        {/*
          Pour que le calendrier s'intègre mieux, on peut le faire apparaître dans un "pop-over".
          Pour l'instant, gardons-le affiché. Si le style est trop grand, dis-le moi, on l'ajustera.
        */}
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <DateRange
            editableDateInputs={true}
            onChange={(item) => setDateRange([item.selection])}
            moveRangeOnFirstSelection={false}
            ranges={dateRange}
            minDate={new Date()}
            disabledDates={disabledDates}
            rangeColors={["#C59D5F"]}
            className="w-full"
          />
        </div>
      </div>

      {/* Inputs Client */}
      <div className="space-y-4 mb-6">
        <Input
          type="text"
          name="name"
          value={clientInfo.name}
          onChange={handleInputChange}
          placeholder="Votre nom complet"
          required
        />

        <Input
          type="email"
          name="email"
          value={clientInfo.email}
          onChange={handleInputChange}
          placeholder="Adresse e-mail"
          required
        />

        <Input
          type="tel"
          name="phone"
          value={clientInfo.phone}
          onChange={handleInputChange}
          placeholder="Numéro de téléphone"
          required
        />
      </div>

      {/* Récapitulatif Prix & Bouton */}
      <div className="border-t border-gray-100 pt-4 space-y-4">
        <div className="flex justify-between items-center text-lg">
          <span className="font-bold text-dark">
            {pricePerNight}€ x {days} nuits
          </span>
          <span className="font-bold text-dark">{totalPrice}€</span>
        </div>

        <Button type="submit" className="bg-primary w-full !py-4 text-lg">
          {status === "loading" ? "Vérification..." : "Confirmer & Réserver"}
        </Button>
      </div>
    </form>
  );
}

export default BookingForm;
