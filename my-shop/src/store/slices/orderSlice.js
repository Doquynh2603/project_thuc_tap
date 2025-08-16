import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getOrder, updateOrder } from "../../services/orderService";
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (userId) => {
    const ordersData = await getOrder(userId);
    return ordersData;
  }
);
export const updateOrderStatus = createAsyncThunk(
  "orders/updateOrderStatus",
  async ({ userId, order, status }, { rejectWithValue }) => {
    try {
      await updateOrder(userId, order, status);
      return { orderId: order.id, status };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
const orderSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [],
    checkOutData: {
      from: null,
      selectedProductId: [],
    },
    loading: false,
    error: null,
    message: null,
  },
  reducers: {
    setCheckOutData: (state, action) => {
      state.checkOutData = {
        from: action.payload.from,
        selectedProductId: action.payload.selectedProductId,
      };
    },
    clearCheckOutData: (state) => {
      state.checkOutData = {
        from: null,
        selectedProductId: [],
      };
    },
    clearOrders: (state) => {
      state.orders = [];
    },
    clearMessageOrder: (state) => {
      state.message = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const { orderId, status } = action.payload;
        const index = state.orders.findIndex((order) => order.id === orderId);
        if (index !== -1) {
          state.orders[index].status = status;
        }
        state.message = "Hủy đơn hàng thành công";
      });
  },
});

export const {
  setCheckOutData,
  clearCheckOutData,
  clearOrders,
  clearMessageOrder,
} = orderSlice.actions;
export default orderSlice.reducer;
