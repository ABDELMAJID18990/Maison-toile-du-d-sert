import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAccommodations } from '../features/rooms/accommodationsSlice';
import { RoomCardSkeleton } from '../features/rooms/RoomCard';
import RoomCard from '../features/rooms/RoomCard';

const RoomsPage = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.accommodations);

  useEffect(() => {
    // On ne fetch que si on n'a pas déjà les données en mémoire (optimisation Redux)
    if (status === 'idle') {
      dispatch(fetchAccommodations());
    }
  }, [status, dispatch]);

  return (
    <div className="bg-background min-h-screen font-sans pb-24">
      
      {/* EN-TÊTE ÉPURÉ (Fait très "Boutique Hotel") */}
      <div className="bg-dark text-white pt-36 pb-24 text-center px-6 relative overflow-hidden">
        {/* Petit effet visuel doré en fond */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10">
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
                Votre Repos
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
                Nos Suites & Tentes
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
                Découvrez nos hébergements conçus pour vous offrir un confort absolu en plein cœur du Sahara, là où le luxe rencontre l'authenticité.
            </p>
        </div>
      </div>

      {/* GRILLE DES CHAMBRES */}
      <div className="container mx-auto px-6 mt-16 max-w-7xl">
        
        {status === 'failed' && (
          <div className="text-center text-red-500 bg-red-50 p-4 rounded-xl border border-red-100">
            Oups ! Impossible de charger le catalogue : {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Affichage des Squelettes ou des vraies Cartes */}
          {status === 'loading'
            ? [...Array(6)].map((_, index) => <RoomCardSkeleton key={index} />)
            : items.map((room) => (
                <RoomCard key={room.id} {...room} image={room.image_url} />
              ))
          }
        </div>
        
      </div>
    </div>
  );
};

export default RoomsPage;