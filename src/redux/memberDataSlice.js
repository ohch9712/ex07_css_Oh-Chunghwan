import { createSlice } from '@reduxjs/toolkit';
import { 
  getMemberListThunk, 
  getMemberThunk, 
  deleteMemberThunk,
  updateMemberThunk
} from '../service/authThunk';

const initialState = {
  loading: false,
  data: [],           
  selectedUser: null, 
  error: null,
};

const memberDataSlice = createSlice({
  name: 'memberData',
  initialState,
  reducers: {}, 
  extraReducers: (builder) => {
    builder
      .addCase(getMemberListThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getMemberThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedUser = action.payload;
      })
      .addCase(deleteMemberThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      }) 

      .addCase(updateMemberThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedUser = action.payload; 
        state.error = null;
      });
  },
});

export default memberDataSlice.reducer;