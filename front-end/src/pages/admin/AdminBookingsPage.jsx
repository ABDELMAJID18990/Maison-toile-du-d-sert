import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllBookings,
  updateBookingStatus,
} from "../../features/bookings/bookingsSlice";
import toast from "react-hot-toast";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";

import LoadingSpinner from "../../components/ui/LoadingSpinner";
import Button from "../../components/ui/Button";

const AdminBookingsPage = () => {
  const dispatch = useDispatch();
  const { allBookings, status, error } = useSelector((state) => state.bookings);

  useEffect(() => {
    dispatch(fetchAllBookings());
  }, [dispatch]);

  const handleStatusChange = async (id, newStatus) => {
    // Demande de confirmation simple avant d'annuler ou compléter (UX)
    if (
      newStatus === "cancelled" &&
      !window.confirm("Êtes-vous sûr de vouloir annuler cette réservation ?")
    )
      return;

    try {
      await dispatch(updateBookingStatus({ id, status: newStatus })).unwrap();
      toast.success(`Statut mis à jour : ${newStatus}`);
    } catch (err) {
      toast.error(err?.message || "Erreur lors de la mise à jour.");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "confirmed":
        return (
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">
            Confirmé
          </span>
        );
      case "cancelled":
        return (
          <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold">
            Annulé
          </span>
        );
      case "completed":
        return (
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
            Terminé
          </span>
        );
      default:
        return (
          <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold">
            En attente
          </span>
        );
    }
  };

  // 🧠 LA STATE MACHINE VISUELLE (Règles du Back-End)
  const renderActionButtons = (booking) => {
    // Règle 1 : États finaux (Verrouillés)
    if (booking.status === "cancelled" || booking.status === "completed") {
      return (
        <span className="text-gray-400 italic text-sm font-medium">
          Archivé (État final)
        </span>
      );
    }

    return (
      <div className="flex justify-end gap-2">
        {/* Règle 2 : De Pending -> Confirmed */}
        {booking.status === "pending" && (
          <Button
            onClick={() => handleStatusChange(booking.id, "confirmed")}
            className="!px-3 !py-1.5 !text-xs !rounded-lg bg-green-600 hover:bg-green-700"
          >
            Confirmer
          </Button>
        )}

        {/* Règle 3 : De Confirmed -> Completed */}
        {booking.status === "confirmed" && (
          <Button
            onClick={() => handleStatusChange(booking.id, "completed")}
            className="!px-3 !py-1.5 !text-xs !rounded-lg bg-blue-600 hover:bg-blue-700"
          >
            Clôturer le séjour
          </Button>
        )}

        {/* Règle 4 : L'annulation est toujours possible tant que ce n'est pas final */}
        <Button
          onClick={() => handleStatusChange(booking.id, "cancelled")}
          className="!px-3 !py-1.5 !text-xs !rounded-lg bg-red-100 !text-red-700 hover:bg-red-200"
        >
          Annuler
        </Button>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif font-bold text-dark">
          Gestion des Réservations
        </h1>
      </div>

      {status === "failed" && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
          Erreur de chargement : {error}
        </div>
      )}

      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
        {/* Affichage du Spinner PENDANT le chargement initial */}
        {status === "loading" && allBookings.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider border-b border-gray-200">
                  <th className="p-4 font-bold">ID</th>
                  <th className="p-4 font-bold">Client</th>
                  <th className="p-4 font-bold">Dates</th>
                  <th className="p-4 font-bold">Total</th>
                  <th className="p-4 font-bold">Statut</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {allBookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="p-4 text-gray-500 font-medium">
                      #{booking.id}
                    </td>

                    <td className="p-4">
                      <p className="font-bold text-dark">
                        {booking.client_name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {booking.client_email}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {booking.client_phone}
                      </p>
                    </td>

                    <td className="p-4 text-sm text-dark">
                      Du{" "}
                      <span className="font-bold">
                        {format(
                          parseISO(booking.check_in_date),
                          "dd MMM yyyy",
                          { locale: fr },
                        )}
                      </span>
                      <br />
                      Au{" "}
                      <span className="font-bold">
                        {format(
                          parseISO(booking.check_out_date),
                          "dd MMM yyyy",
                          { locale: fr },
                        )}
                      </span>
                    </td>

                    <td className="p-4 font-bold text-primary">
                      {booking.total_price}€
                    </td>

                    <td className="p-4">{getStatusBadge(booking.status)}</td>

                    <td className="p-4 text-right">
                      {/* On appelle notre fonction de State Machine */}
                      {renderActionButtons(booking)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {allBookings.length === 0 && (
              <div className="p-8 text-center text-gray-500 italic">
                Aucune réservation trouvée.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookingsPage;
