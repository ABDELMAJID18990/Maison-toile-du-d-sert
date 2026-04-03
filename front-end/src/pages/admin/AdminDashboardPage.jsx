import React, {useEffect} from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchAccommodations } from "../../features/rooms/accommodationsSlice";
import { fetchActivities } from "../../features/activities/activitiesSlice";
import { fetchAllBookings } from "../../features/bookings/bookingsSlice";
import LoadingSpinner from '../../components/ui/LoadingSpinner';


const AdminDashboardPage = () => {
    const dispatch = useDispatch();
  const { items : accommodations, status, error } = useSelector((state) => state.accommodations);
  const { items: activities } = useSelector((state) => state.activities);
  const { allBookings } = useSelector((state) => state.bookings);

  useEffect(() => {
    dispatch(fetchAccommodations());
    dispatch(fetchActivities());
    dispatch(fetchAllBookings());

    
  }, [dispatch]);

  const chiffreAffaire = allBookings.reduce((acc, curVal) => {
                    return curVal.status === 'confirmed' || curVal.status === 'completed' ?
                        Number(curVal.total_price || 0) + acc
                     : acc;
          }, 0);

  return (
    <div>
        <div className="max-w-6xl mx-auto p-4">
            {
                (status === 'loading') ? (<LoadingSpinner/>) : (
                    <div className="bg-white [box-shadow:0_4px_24px_-8px_rgba(0,0,0,0.2)] grid lg:grid-cols-3 sm:grid-cols-2 sm:gap-24 gap-12 rounded-3xl px-16 lg:px-20 py-10">
        <div className="text-center">
          <h3 className="font-serif text-dark text-4xl font-extrabold">{accommodations.length}<span className="text-primary"></span></h3>
          <p className="text-gray-500 text-base font-medium mt-3">Le nombre total de logements</p>
        </div>
        <div className="text-center">
          <h3 className="font-serif text-dark text-4xl font-extrabold">{allBookings.filter(b => b.status === 'pending').length}<span className="text-primary"></span></h3>
          <p className="text-gray-500 text-base font-medium mt-3"> Le nombre de réservations en attente</p>
        </div>
        <div className="text-center">
          <h3 className="font-serif text-dark text-4xl font-extrabold">{chiffreAffaire}<span className="text-primary"> €</span></h3>
          <p className="text-gray-500 text-base font-medium mt-3">Le Chiffre d'Affaires</p>
        </div>
        
      </div>
                )
            }
      
    </div>
    </div>
  )
}

export default AdminDashboardPage