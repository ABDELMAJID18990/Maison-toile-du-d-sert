import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

const initialState = {
    items: [],
    status: 'idle',
    error: ''
};

export const fetchAccommodations = createAsyncThunk(
    'accommodations/fetchAll',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/accommodations');

            return response.data.data;

        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(response.error.data.message);
        }
    }
);

export const addAccommodation = createAsyncThunk(
    'accommodations/add',
    async (formData, { rejectWithValue }) => {
        try {
            const response = await api.post('/accommodations', formData);

            return response.data.data;

        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(response.error.data.message);
        }
    }
);

export const deleteAccommodation = createAsyncThunk(
    'accommodations/delete',
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.delete(`/accommodations/${id}`);

            return id;

        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(response.error.data.message);
        }
    }
);

export const updateAccommodation = createAsyncThunk(
    'accommodations/update',
    async ({ formData, id }, { rejectWithValue }) => {
        try {
            const response = await api.post(`/accommodations/${id}`, formData);

            return response.data.data;

        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(error.response?.data?.message || error.message || "Une erreur est survenue");
        }
    }
);



const accommodationsSlice = createSlice({
    name: 'accommodations',
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAccommodations.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchAccommodations.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchAccommodations.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            .addCase(addAccommodation.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(addAccommodation.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items.push(action.payload);
            })
            .addCase(addAccommodation.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de la réservation';;
            })
            .addCase(deleteAccommodation.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(deleteAccommodation.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = state.items.filter(a => a.id !== action.payload);
            })
            .addCase(deleteAccommodation.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de la réservation';;
            })
            .addCase(updateAccommodation.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(updateAccommodation.fulfilled, (state, action) => {
                state.status = 'succeeded';
                const updateAccommmodation = action.payload;
                const index = state.items.findIndex(a => a.id === updateAccommmodation.id);
                if (index !== -1) {
                    state.items[index] = updateAccommmodation;
                }
            })
            .addCase(updateAccommodation.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de la réservation';;
            });
    }
})

export default accommodationsSlice.reducer;