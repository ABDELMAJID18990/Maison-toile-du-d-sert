import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

const initialState = {
    myBookings: [],
    allBookings: [],
    error: null,
    status: 'idle'
};

export const createBooking = createAsyncThunk(
    'booking/create',
    async (bookingData, { rejectWithValue }) => {
        try {
            const response = await api.post('/bookings', bookingData);

            return response.data.data;

        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(error.response.data.message);
        }
    }
);

export const fetchMyBookings = createAsyncThunk(
    'bookings/fetchMine',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/my-bookings');

            return response.data.data;

        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(error.response.data.message);
        }
    }
);

export const fetchAllBookings = createAsyncThunk(
    'bookings/fetchAllAdmin',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/bookings');

            return response.data.data;

        } catch (error) {
            if (!error.response) throw error;
 return rejectWithValue(error.response.data.message || "Erreur de chargement");        }
    }
);

export const updateBookingStatus = createAsyncThunk(
    'bookings/updateStatus',
    async ({id, status}, { rejectWithValue }) => {
        try {
            const response = await api.patch(`/bookings/${id}/status`, {status});
            console.log("Response from updateBookingStatus:", response.data); // Debug log
            return response.data.data;

        } catch (error) {
            if (!error.response) throw error;
 return rejectWithValue(error.response.data.message || "Erreur de mise à jou");        }
    }
);


const bookingSlice = createSlice({
    name: 'booking',
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createBooking.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(createBooking.fulfilled, (state) => {
                state.status = 'succeeded';
                state.error = null;
            })
            .addCase(createBooking.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de la réservation';
            })
            .addCase(fetchMyBookings.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchMyBookings.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.error = null;
                state.myBookings = action.payload;
            })
            .addCase(fetchMyBookings.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de detching les réservations';
            })
            .addCase(fetchAllBookings.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchAllBookings.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.error = null;
                state.allBookings = action.payload;
            })
            .addCase(fetchAllBookings.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de detching les réservations';
            })
            .addCase(updateBookingStatus.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(updateBookingStatus.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.error = null;
                const updatedBooking = action.payload;
                // On cherche la ligne dans le tableau
                const index = state.allBookings.findIndex(b => b.id === updatedBooking.id);
                // On remplace juste cette ligne, pas besoin de recharger toute la page !
                state.allBookings[index] = updatedBooking;

            })
            .addCase(updateBookingStatus.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de la réservation';
            });
    }

})

export default bookingSlice.reducer;