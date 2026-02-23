import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUsers, createUser, editUser, removeUser } from '../services/usersServices.js';

export const loadUsers = createAsyncThunk('users/loadUsers', async (_, API) => {
  try {
    return await fetchUsers();
  }
  catch (error) {
    return API.rejectWithValue(error.message);
  }
});

export const addUser = createAsyncThunk('users/addUser', async (user, API) => {
  try {
    const data = await createUser(user);
    return { ...user, id: Date.now() };
  } catch (error) {
    return API.rejectWithValue(error.message);
  }
});

export const updateUser = createAsyncThunk('users/updateUser', async (user, API) => {
  try {
    return await editUser(user);
  } catch (error) {
    return API.rejectWithValue(error.message);
  }
});

export const deleteUser = createAsyncThunk('users/deleteUser', async (id, API) => {
  try {
    return await removeUser(id);
  } catch (error) {
    return API.rejectWithValue(error.message);
  }
});


const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(loadUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addUser.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })

      .addCase(updateUser.fulfilled, (state, action) => {
        const index = state.list.findIndex(u => u.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })

      .addCase(deleteUser.fulfilled, (state, action) => {
        state.list = state.list.filter(u => u.id !== action.payload);
      });
  },
});

export default usersSlice.reducer;