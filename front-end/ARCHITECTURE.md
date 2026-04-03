# 📊 Analyse Complète de la Structure du Projet

## Vue d'ensemble générale

- **Type**: Application React + Redux avec Vite
- **Framework**: React 19 + React Router DOM v7
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS + PostCSS
- **API**: Axios (Backend: `localhost:8000/api`)
- **Build Tool**: Vite

---

## 🏗️ Architecture complète du projet

```
📁 front-end/
├── 📄 package.json          (Dépendances, scripts)
├── 📄 vite.config.js        (Config Vite + React)
├── 📄 tailwind.config.js    (Config Tailwind CSS)
├── 📄 postcss.config.js     (Config PostCSS)
├── 📄 eslint.config.js      (Linting)
├── 📄 index.html            (Point d'entrée HTML)
├── 📄 README.md
│
└── 📁 src/
    ├── 📄 main.jsx          (Entry point React)
    ├── 📄 App.jsx           (Routeur principal)
    ├── 📄 App.css
    ├── 📄 index.css         (Styles globaux)
    │
    ├── 📁 app/                    [Configuration State Management]
    │   └── 📄 store.js            (Redux store)
    │
    ├── 📁 features/               [Slices Redux]
    │   ├── 📁 auth/               (Authentification)
    │   │   └── 📄 authSlice.js    (State auth)
    │   │
    │   ├── 📁 rooms/              (Hébergements)
    │   │   ├── 📄 accommodationsSlice.js
    │   │   └── 📄 RoomCard.jsx    (Composant chambre)
    │   │
    │   ├── 📁 bookings/           (Réservations)
    │   │   ├── 📄 bookingsSlice.js
    │   │   └── 📄 BookingForm.jsx
    │   │
    │   └── 📁 activities/         (Activités)
    │       └── 📄 activitiesSlice.js
    │
    ├── 📁 components/             [Composants React]
    │   │
    │   ├── 📁 shared/             (Composants utilisés partout)
    │   │   ├── 📄 Navbar.jsx      (Barre de navigation)
    │   │   ├── 📄 Footer.jsx      (Pied de page)
    │   │   ├── 📄 ProtectedRoute.jsx (Routes protégées)
    │   │   ├── 📄 AdminRoute.jsx  (Routes admin)
    │   │   ├── 📄 GuestRoute.jsx  (Routes invités)
    │   │   ├── 📄 TestimonialCard.jsx
    │   │   └── 📄 TestimonialsSection.jsx
    │   │
    │   ├── 📁 ui/                 (Composants UI réutilisables)
    │   │   ├── 📄 Button.jsx
    │   │   ├── 📄 Input.jsx
    │   │   └── 📄 LoadingSpinner.jsx
    │   │
    │   └── 📁 admin/              (Composants administration)
    │       ├── 📄 AdminLayout.jsx (Layout admin)
    │       ├── 📄 AccommodationForm.jsx
    │       └── 📄 ActivityForm.jsx
    │
    ├── 📁 pages/                  [Pages/Routes principales]
    │   ├── 📄 HomePage.jsx        (Accueil)
    │   ├── 📄 RoomDetailsPage.jsx (Détails chambre)
    │   ├── 📄 ActivitiesPage.jsx  (Liste activités)
    │   ├── 📄 ContactPage.jsx     (Contact)
    │   ├── 📄 LoginPage.jsx       (Connexion)
    │   ├── 📄 RegisterPage.jsx    (Inscription)
    │   ├── 📄 MyBookingsPage.jsx  (Mes réservations - protégé)
    │   │
    │   └── 📁 admin/              (Pages administration)
    │       ├── 📄 AdminDashboardPage.jsx (Tableau de bord)
    │       ├── 📄 AdminBookingsPage.jsx  (Gestion réservations)
    │       ├── 📄 AdminAccommodationsPage.jsx (Gestion chambres)
    │       └── 📄 AdminActivitiesPage.jsx    (Gestion activités)
    │
    ├── 📁 services/               [Services & API]
    │   └── 📄 api.js              (Client Axios configuré)
    │
    └── 📁 utils/                  [Utilitaires]
        └── 📄 constants.js        (Constantes globales)
```

---

## 🔀 Flux de routage (React Router)

```
BrowserRouter
│
├── LAYOUT: <Navbar />
│   ├── / → HomePage
│   ├── /chambres/:id → RoomDetailsPage
│   ├── /activities → ActivitiesPage
│   ├── /contact → ContactPage
│   │
│   └── PROTECTED (nécessite authentification)
│       └── /mes-reservations → MyBookingsPage
│
├── ADMIN ROUTES (nécessite rôle admin)
│   └── LAYOUT: <AdminLayout />
│       ├── /admin → AdminDashboardPage
│       ├── /admin/bookings → AdminBookingsPage
│       ├── /admin/accommodations → AdminAccommodationsPage
│       └── /admin/activities → AdminActivitiesPage
│
└── GUEST ROUTES (pour utilisateurs non connectés)
    ├── /login → LoginPage
    └── /register → RegisterPage
```

---

## 🗂️ State Management (Redux)

```
Redux Store {
  auth: {
    isAuthenticated,
    user,
    token,
    userRole,  // 'guest' ou 'admin'
    ...
  },
  accommodations: {
    rooms: [],
    loading,
    error,
    ...
  },
  bookings: {
    userBookings: [],
    allBookings: [],  // admin
    loading,
    ...
  },
  activities: {
    activities: [],
    loading,
    error,
    ...
  }
}
```

---

## 📡 Communication API

- **Client HTTP**: Axios
- **Base URL**: `http://localhost:8000/api`
- **Authentification**: Bearer Token (localStorage: `authToken`)
- **Interceptors**: Ajout automatique du token aux requêtes

---

## 🔐 Système de protection des routes

1. **ProtectedRoute** - Vérifie authentification (guest → admin)
2. **AdminRoute** - Vérifie rôle admin
3. **GuestRoute** - Accessible uniquement déconnecté

---

## 📦 Dépendances principales

| Paquet | Utilité |
|--------|---------|
| **@reduxjs/toolkit** | State management |
| **react-router-dom** | Routage |
| **axios** | Requêtes HTTP |
| **react-hot-toast** | Notifications |
| **react-date-range** | Sélecteur de dates |
| **lucide-react** | Icônes |
| **tailwindcss** | CSS utilitaire |
| **date-fns** | Manipulation de dates |

---

## 🎯 Points clés de l'architecture

✅ **Séparation des concerns**: Features, pages, composants bien organisés  
✅ **Réutilisabilité**: Composants UI et shared centralisés  
✅ **State centralisé**: Redux pour la gestion d'état complexe  
✅ **API centralisée**: Service axios avec interceptors  
✅ **Sécurité**: Routes protégées par rôle (guest/admin)  
✅ **Scalabilité**: Structure extensible pour ajouter de nouvelles features
