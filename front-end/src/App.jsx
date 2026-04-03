import { useState } from "react";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import Navbar from "./components/shared/Navbar";
import RoomDetailsPage from "./pages/RoomDetailsPage";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import MyBookingsPage from "./pages/MyBookingsPage";
import RegisterPage from "./pages/RegisterPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import ContactPage from "./pages/ContactPage";
import AdminLayout from "./components/admin/AdminLayout";
import AdminRoute from "./components/shared/AdminRoute";
import AdminBookingsPage from "./pages/admin/AdminBookingsPage";
import AdminAccommodationsPage from "./pages/admin/AdminAccommodationsPage";
import AdminActivitiesPage from "./pages/admin/AdminActivitiesPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import GuestRoute from "./components/shared/GuestRoute";
import RoomsPage from "./pages/RoomsPage";

function App() {
  return (
    <BrowserRouter>
      {/* Le Toaster est placé très haut dans l'app pour que les notifications s'affichent par-dessus tout le reste */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: "#333", color: "#fff" },
        }}
      />

      {/* Plus tard, on mettra notre composant <Navbar /> ici pour qu'il s'affiche sur toutes les pages */}
      <div className="min-h-screen bg-light-bg">
        <Routes>
          <Route element={<Navbar />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/chambres/:id" element={<RoomDetailsPage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/contact" element={<ContactPage />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/mes-reservations" element={<MyBookingsPage />} />
            </Route>
          </Route>

          <Route element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="/admin/bookings" element={<AdminBookingsPage />} />
              <Route
                path="/admin/accommodations"
                element={<AdminAccommodationsPage />}
              />
              <Route
                path="/admin/activities"
                element={<AdminActivitiesPage />}
              />
            </Route>
          </Route>

          <Route element={<GuestRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
