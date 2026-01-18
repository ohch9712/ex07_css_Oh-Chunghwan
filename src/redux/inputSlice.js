import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  username: "",
  password: ""
};

const inputSlice = createSlice({
  name: 'input',
  initialState,
  reducers: {
    setInput: (state, action) => {
      state.username = action.payload.username;
      state.password = action.payload.password;
    }
  }
});

export const { setInput } = inputSlice.actions;
export default inputSlice.reducer;
