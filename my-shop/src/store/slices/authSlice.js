import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  updateUserData,
} from "../../services/userService";
import { clearCart, fetchCart } from "./cartSlice";
import { clearOrders } from "./orderSlice";
export const fetchUser = createAsyncThunk("auth/fetchUser", async () => {
  const userData = await getCurrentUser();
  console.log("userData", userData);

  return userData;
});
export const register = createAsyncThunk(
  "auth/register",
  async ({ email, password, fullname }, { dispatch }) => {
    const user = await registerUser(email, password, fullname);

    dispatch(clearCart());
    await dispatch(fetchCart(user.uid));
    return user;
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { dispatch }) => {
    const user = await loginUser(email, password);
    dispatch(clearCart());
    await dispatch(fetchCart(user.uid));

    return user;
  }
);

export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { dispatch }) => {
    try {
      await logoutUser();
    } finally {
      dispatch(clearCart());
      dispatch(clearOrders());
    }
  }
);

export const updateUser = createAsyncThunk(
  "auth/updateUser",
  async ({ userId, data }, { rejectWithValue }) => {
    try {
      const updateUser = await updateUserData(userId, data);
      return updateUser;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: null,
    error: null,
    message: null,
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
    clearMessage: (state) => {
      state.message = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.message = "Đăng ký thành công";
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Đăng kí thất bại";
      })
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.message = "Đăng nhập thành công";
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Sai email/mật khẩu";
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
      })
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.message = "Lưu thay đổi thành công";
        state.error = null;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Lưu thay đổi thất bại";
        state.message = null;
      });
  },
});
export const { setUser, clearUser, clearMessage } = authSlice.actions;
export default authSlice.reducer;
