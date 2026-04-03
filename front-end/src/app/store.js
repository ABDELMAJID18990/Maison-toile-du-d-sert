import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/auth/authSlice';
import accommodationReducer from '../features/rooms/accommodationsSlice';
import bookingReducer from '../features/bookings/bookingsSlice';
import activitiesReducer from '../features/activities/activitiesSlice';


export const store = configureStore({
    reducer : {
        auth  : authReducer,
        accommodations: accommodationReducer,
        bookings : bookingReducer,
        activities : activitiesReducer, 
    }
    
})