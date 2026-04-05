import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { fetchAccommodations } from "../features/rooms/accommodationsSlice";
import { fetchActivities } from "../features/activities/activitiesSlice";

import { RoomCardSkeleton} from "../features/rooms/RoomCard";
import RoomCard from "../features/rooms/RoomCard";

import ActivityCard from "../components/shared/ActivityCard";
import LoadingSpinner from "../components/ui/LoadingSpinner";

import TestimonialsSection from "../components/shared/TestimonialsSection";
import StorySection from "../components/shared/StorySection";

function HomePage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.accommodations);
  const {
    items: activitiesItems,
    status: activitiesStatus,
    error: activitiesError,
  } = useSelector((state) => state.activities);

  const { isAuthenticated } = useSelector((state) => state.auth);

  // ✅ FIX : useEffect séparés pour éviter les re-renders croisés
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchAccommodations());
    }
  }, [status, dispatch]);

  useEffect(() => {
    if (activitiesStatus === "idle") {
      dispatch(fetchActivities());
    }
  }, [activitiesStatus, dispatch]);

  const featuredActivities = activitiesItems.slice(0, 3);

  return (
    <div className="bg-background min-h-screen">
      {/* HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden">
        <img
          src="https://media.istockphoto.com/id/1311461207/fr/photo/la-palmeraie-de-tighmert-au-maroc.jpg?s=612x612&w=0&k=20&c=ItkHfgi7_ZICS9eK49eZlt5qvjj0ClAyCFHB9fGXOAU="
          alt="Désert Marocain"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager" // ✅ Charge l'image immédiatement (c'est le Hero)
        />
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
          <h1 className="font-serif text-5xl md:text-7xl text-white font-bold mb-6 leading-tight drop-shadow-lg">
            L'Authenticité au <br /> Cœur de l'Oasis
          </h1>
          <p className="font-sans text-lg md:text-xl text-white/90 mb-10 max-w-xl font-light">
            Plus qu'un hôtel, une maison de famille au milieu des dunes.
          </p>

          <div className="flex flex-col md:flex-row gap-4">
            <a
              href="#chambres"
              className="px-8 py-3 bg-white text-dark font-bold rounded-full hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Nos Chambres
            </a>
            <Link
              to={isAuthenticated ? "/mes-reservations" : "/login"}
              className="px-8 py-3 bg-primary text-white font-bold rounded-full hover:bg-primary/90 transition-colors duration-300 shadow-lg"
            >
              Réserver Maintenant
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION CHAMBRES */}
      <section id="chambres" className="container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">
            Hébergement
          </span>
          <h2 className="text-4xl font-serif text-dark mt-2">
            Nos Suites Sahariennes
          </h2>
        </div>

        {status === "failed" && (
          <div className="text-center text-red-500 bg-red-50 p-4 rounded-xl">
            Oups ! Impossible de charger les chambres : {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {status === "loading"
            ? [...Array(6)].map((_, index) => <RoomCardSkeleton key={index} />)
            : items.map((room) => (
                <RoomCard key={room.id} {...room} image={room.image_url} />
              ))}
        </div>
      </section>

      <StorySection />

      <TestimonialsSection />

      {/* SECTION ACTIVITÉS */}
      <section className="py-20 px-6 bg-gradient-to-b from-background to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-bold tracking-widest uppercase text-sm">
              Évasions & Découvertes
            </span>
            <h2 className="text-4xl font-serif text-dark mt-2">
              Vivez l'Expérience Désert
            </h2>
          </div>

          {activitiesStatus === "loading" && (
            <div className="flex justify-center py-12">
              <LoadingSpinner />
            </div>
          )}

          {activitiesStatus === "failed" && (
            <div className="text-center py-12">
              <p className="text-red-500 font-semibold">
                Erreur lors du chargement des activités : {activitiesError}
              </p>
            </div>
          )}

          {activitiesStatus === "succeeded" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {featuredActivities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} />
                ))}
              </div>

              <div className="text-center">
                <Link
                  to="/activities"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full font-bold px-8 py-3 transition-colors duration-300 inline-block"
                >
                  Découvrir toutes nos activités
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default HomePage;