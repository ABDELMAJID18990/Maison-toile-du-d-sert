import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Tent,
  CalendarDays,
  Map,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };
  
  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      
      {/* 
        📱 1. HEADER MOBILE (FIXE)
        Visible uniquement sur mobile (md:hidden).
        z-50 pour rester au-dessus de tout.
      */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-dark text-white z-50 flex justify-between items-center px-4 h-16 shadow-md">
        {/* Bouton Burger à GAUCHE */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="text-white hover:text-primary focus:outline-none p-2"
        >
          {isSidebarOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Titre à DROITE */}
        <h2 className="text-xl font-serif text-primary font-bold tracking-widest">
          ADMIN ÉTOILE
        </h2>
      </div>

      {/* 
        🌑 2. OVERLAY MOBILE 
        Fond noir semi-transparent quand le menu est ouvert.
      */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* 
        🖥️ 3. SIDEBAR (Barre latérale) 
        - Mobile : Fixed, cachée par défaut (-translate-x-full), glisse (translate-x-0).
        - Desktop : Relative, toujours visible (translate-x-0).
      */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-dark text-white flex flex-col shadow-2xl 
        transform transition-transform duration-300 ease-in-out border-r border-white/5
        md:relative md:translate-x-0 
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        {/* 
           EN-TÊTE SIDEBAR :
           'hidden md:flex' -> Caché sur Mobile (car déjà en haut), Visible sur Desktop.
        */}
        <div className="h-20 items-center px-8 border-b border-white/10 hidden md:flex">
          <h2 className="text-xl font-serif text-primary font-bold tracking-[0.2em]">
            ADMIN ÉTOILE
          </h2>
        </div>
        
        {/* 
           NAVIGATION :
           - 'pt-20' sur mobile : Pousse les liens vers le bas pour ne pas être cachés par le header fixe.
           - 'md:pt-4' sur desktop : Padding standard.
        */}
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto pt-24 md:pt-8">
          <Link to="/admin" onClick={() => setIsSidebarOpen(false)} 
            className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-primary transition-all group">
            <LayoutDashboard size={20} className="group-hover:scale-110 transition-transform" /> 
            <span className="font-medium">Tableau de bord</span>
          </Link>
          
          <Link to="/admin/bookings" onClick={() => setIsSidebarOpen(false)} 
            className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-primary transition-all group">
            <CalendarDays size={20} className="group-hover:scale-110 transition-transform" /> 
            <span className="font-medium">Réservations</span>
          </Link>
          
          <Link to="/admin/accommodations" onClick={() => setIsSidebarOpen(false)} 
            className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-primary transition-all group">
            <Tent size={20} className="group-hover:scale-110 transition-transform" /> 
            <span className="font-medium">Logements</span>
          </Link>
          
          <Link to="/admin/activities" onClick={() => setIsSidebarOpen(false)} 
            className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-primary transition-all group">
            <Map size={20} className="group-hover:scale-110 transition-transform" /> 
            <span className="font-medium">Activités</span>
          </Link>
        </nav>

        {/* ZONE BAS : PROFIL & ACTIONS */}
        <div className="p-4 bg-black/20 border-t border-white/5">
          {/* Profil */}
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
              <span className="text-primary font-serif font-bold">A</span>
            </div>
            <div>
              <p className="text-sm font-bold text-white">Administrateur</p>
              <p className="text-xs text-gray-500">Gérant Principal</p>
            </div>
          </div>

          {/* Boutons */}
          <div className="grid grid-cols-2 gap-2">
            <Link 
              to="/" 
              className="flex flex-col items-center justify-center p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all text-xs gap-1"
            >
              <span>🌍</span>
              Site Public
            </Link>
            
            <button 
              onClick={handleLogout}
              className="flex flex-col items-center justify-center p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-all text-xs gap-1 group"
            >
              <LogOut size={14} className="group-hover:translate-x-1 transition-transform" />
              Déconnexion
            </button>
          </div>
        </div>
      </aside>

      {/* 
        📄 4. ZONE DE CONTENU PRINCIPAL
        - 'pt-16' sur mobile : Pour que le contenu ne soit pas caché sous le header fixe.
        - 'md:pt-0' sur desktop : Pas de padding nécessaire.
      */}
      <main className="flex-1 overflow-y-auto bg-gray-50 pt-16 md:pt-0">
        <div className="p-4 md:p-8">
           {/* Ici s'afficheront tes pages AdminDashboard, AdminBookings, etc. */}
           <Outlet />
        </div>
      </main>

    </div>
  );
};

export default AdminLayout;
