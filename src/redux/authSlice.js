import { createSlice } from '@reduxjs/toolkit';
import { loginThunk } from '../service/authThunk';

const storedUser = sessionStorage.getItem('user');
const initialState = storedUser
    ? JSON.parse(storedUser)
    : { isLoggedIn: false, username: null, loading: false, error: null, result: 0 };

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.isLoggedIn = false;
            state.username = null;
            sessionStorage.removeItem('user');
        }
    },
    extraReducers: (builder) => {
        builder.addCase(loginThunk.fulfilled, (state, action) => {
            state.loading = false;
            if (action.payload.result === 0) {
                state.isLoggedIn = true;
                state.username = action.payload.username;
                sessionStorage.setItem('user', JSON.stringify({
                    isLoggedIn: true,
                    username: action.payload.username
                }));
            } else {
                state.isLoggedIn = false;
                state.error = 'Login failed';
            }
        });
    }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;