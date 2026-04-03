import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { fetchMyBookings } from "../features/bookings/bookingsSlice";

import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale"; // Pour avoir les mois en français !

import LoadingSpinner from "../components/ui/LoadingSpinner";

function MyBookingsPage() {
  const dispatch = useDispatch();
  const { myBookings, status, error } = useSelector((state) => state.bookings);

  useEffect(() => {
    dispatch(fetchMyBookings());
  }, [dispatch]);


  

  return (
    <div className="bg-background min-h-screen pt-32 font-sans">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-10">
          Mes Réservations
        </h1>
        {status === "loading" && <LoadingSpinner />}

        {status === "failed" && (
          <div className="text-center text-red-700 bg-red-100 p-6 rounded-2xl">
            Oups ! Une erreur est survenue : {error}
          </div>
        )}

        {myBookings.length === 0 && status !== "loading" ? (
          <div className="text-center bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-lg">
              Vous n'avez pas encore de réservations.
            </p>
            <Link
              to="/"
              className="mt-4 inline-block bg-primary text-white font-bold py-3 px-6 rounded-full hover:bg-primary-dark transition-colors"
            >
              Découvrir nos suites
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {myBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-transform hover:scale-105"
              >
                <div className="flex-grow">
                  <h3 className="text-2xl font-serif font-bold text-dark">
                    {booking.accommodation?.title ||
                      `Suite #${booking.accommodation_id}`}
                  </h3>
                  <p className="text-gray-500 font-medium mt-1">
                    Du{" "}
                    <span className="font-bold text-dark">
                      {format(parseISO(booking.check_in_date), "dd MMMM yyyy", {
                        locale: fr,
                      })}
                    </span>{" "}
                    au{" "}
                    <span className="font-bold text-dark">
                      {format(
                        parseISO(booking.check_out_date),
                        "dd MMMM yyyy",
                        { locale: fr },
                      )}
                    </span>
                  </p>

                  <div className="mt-4">
                    <span
                      className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${
                        booking.status === "confirmed"
                          ? "bg-green-100 text-green-800"
                          : booking.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                </div>

                <div className="text-left md:text-right mt-4 md:mt-0 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0">
                  <p className="text-sm text-gray-500">Total payé</p>
                  <p className="text-3xl font-serif font-bold text-primary">
                    {Number(booking.total_price).toFixed(2)}€
                  </p>
                  {/* On pourrait ajouter un bouton "Annuler" ici plus tard */}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookingsPage;
