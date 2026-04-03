import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

// On vérifie si des infos utilisateur existent déjà pour le garder connecté
const user = JSON.parse(localStorage.getItem('user'));
const authToken = localStorage.getItem('authToken');

const initialState = {
    user: user || null,
    token: authToken || null,
    isAuthenticated: !!(user && authToken),
    status: 'idle',  // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
};


export const login = createAsyncThunk(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await api.post('/login', credentials);

            const { user, authToken } = response.data.data;

            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('authToken', authToken);

            return { user, authToken };
        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(error.response.data);

        }
    }
);

export const register = createAsyncThunk(
    'auth/register',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await api.post('/register', credentials);

            const { user, authToken } = response.data.data;

            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('authToken', authToken);

            return { user, authToken };
        } catch (error) {
            if (!error.response) throw error;
            return rejectWithValue(error.response.data);

        }
    }
);

export const logout = createAsyncThunk(
    'auth/logout',
    async(_, {rejectWithValue}) => {
        try {
            await api.post('/logout');

            localStorage.removeItem('user');
            localStorage.removeItem('authToken');

            return true;

        }catch(error){
            if (!error.response) throw error;
            
            return rejectWithValue(error.response.data);

        }
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.error = null;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.token = action.payload.authToken;

            })
            .addCase(login.rejected, (state, action) => {

                state.status = 'failed';
                // action.payload vient directement de ce qui a été retourné par rejectWithValue
                state.error = action.payload?.message || action.error?.message || 'Échec de la connexion';
                state.isAuthenticated = false;
                state.user = null;
                state.token = null;
            })
            .addCase(register.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(register.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.error = null;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.token = action.payload.authToken;

            })
            .addCase(register.rejected, (state, action) => {

                state.status = 'failed';
                // action.payload vient directement de ce qui a été retourné par rejectWithValue
                state.error = action.payload?.message || action.error?.message || 'Échec de la connexion';
                state.isAuthenticated = false;
                state.user = null;
                state.token = null;
            })
            .addCase(logout.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(logout.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.error = null;
                state.isAuthenticated = false ;
                state.user = null ;
                state.token = null ;
            })
            .addCase(logout.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload?.message || action.error?.message || 'Échec de la déconnexion';
            });

    },
});

// export const {logout} = authSlice.actions;

export default authSlice.reducer;