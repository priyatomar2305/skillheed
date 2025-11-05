// src/redux/slices/userSlice.js
import { postapi } from '@/Api/PostApi';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
export const fetchUserById = createAsyncThunk(
  'user/fetchUserById',
  async ({ token, requiredata }, thunkAPI) => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      };

      const data = { requiredata };
      const response = await postapi("user/get_user_by_id", data, headers);
      
      return response.user;
    } catch (error) {
      const err = error?.response?.data?.error;

      if (err === "TokenExpiredError") {
        try {
          const newTokenResponse = await postapi("refersh/access/token", {}, {}, true);
          const newToken = newTokenResponse?.accessToken;
          localStorage.setItem("token", newToken);
          // Retry original request with new token
          const retryHeaders = {
            Authorization: `Bearer ${newToken}`,
            'Content-Type': 'application/json',
          };

          const retryData = { requiredata };
          const retryResponse = await postapi("user/get_user_by_id", retryData, retryHeaders);
          return retryResponse.user;
        } catch (refreshError) {
          return thunkAPI.rejectWithValue(refreshError.response?.data || refreshError.message);
        }
      }

      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: {
    userData: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.loading = false;
        state.userData = action.payload;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default userSlice.reducer;
