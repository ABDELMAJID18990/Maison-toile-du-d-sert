import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

const initialState = {
    items: [],
    status: 'idle',
    error: null,
};

export const fetchActivities = createAsyncThunk(
    'activities/fetchAll',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/activities');

            return response.data.data

        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(error.response.data);
        }
    }
);

export const addActivity = createAsyncThunk(
    'activities/add',
    async (formData, { rejectWithValue }) => {
        try {
            const response = await api.post('/activities', formData);

            return response.data.data;

        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(response.error.data.message);
        }
    }
);

export const deleteActivity = createAsyncThunk(
    'activities/delete',
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.delete(`/activities/${id}`);

            return id;

        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(response.error.data.message);
        }
    }
);

export const updateActivity = createAsyncThunk(
    'activities/update',
    async ({ formData, id }, { rejectWithValue }) => {
        try {
            const response = await api.post(`/activities/${id}`, formData);

            return response.data.data;

        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(error.response?.data?.message || error.message || "Une erreur est survenue");
        }
    }
);


const activitiesSlice = createSlice({
    name: 'activities',
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchActivities.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchActivities.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
                state.error = null;
            })
            .addCase(fetchActivities.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            .addCase(addActivity.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(addActivity.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items.push(action.payload);
            })
            .addCase(addActivity.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de la réservation';;
            })
            .addCase(deleteActivity.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(deleteActivity.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = state.items.filter(a => a.id !== action.payload);
            })
            .addCase(deleteActivity.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de la réservation';;
            })
            .addCase(updateActivity.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(updateActivity.fulfilled, (state, action) => {
                state.status = 'succeeded';
                const updateActivity = action.payload;
                const index = state.items.findIndex(a => a.id === updateActivity.id);
                if (index !== -1) {
                    state.items[index] = updateActivity;
                }
            })
            .addCase(updateActivity.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de la réservation';;
            });
    }
});

export default activitiesSlice.reducer;