import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addToCart,
  deleteCartItem,
  getCart,
  updateCartItem,
} from "../../services/cartService";
export const fetchCart = createAsyncThunk("cart/fetchCart", async (userId) => {
  const cartData = await getCart(userId);

  return cartData;
});
export const addToCartItem = createAsyncThunk(
  "cart/addToCartItem",
  async (payload, { dispatch }) => {
    const { userId, productId, qty } = payload;
    if (!userId) {
      const localcart = { newItem: { productId }, qty };
      dispatch(addCartItemLocal(localcart));
      console.log("lưu vào local sản phẩm mới thành công", localcart);

      return;
    } else {
      const newItem = await addToCart(userId, productId, qty);
      console.log("dữ liệu trả về từ firestore khi thêm sản phẩm", newItem);

      dispatch(addCartItemLocal({ newItem, qty }));
    }
  }
);
export const updateQuantity = createAsyncThunk(
  "cart/updateQuantity",
  async (payload, { dispatch }) => {
    const { userId, id, quantity } = payload;
    console.log(payload);

    console.log(typeof quantity);
    if (!userId) {
      dispatch(updateQuantityLocal({ id: id, quantity }));
      console.log("update số lượng sản phẩm trong giỏ hàng ở local thành công");
      return;
    }
    await updateCartItem(userId, id, quantity);
    dispatch(updateQuantityLocal({ id: id, quantity }));
    return { id: id, quantity };
  }
);
export const removeCartItem = createAsyncThunk(
  "cart/removeCartItem",
  async ({ userId, productIds }, { dispatch }) => {
    console.log("id của sản phẩm cần xóa trong giỏ hàng", productIds);
    if (!userId) {
      dispatch(removeCartItemLocal(productIds));
      console.log("xóa sản phẩm trong local thành công");
      return;
    }
    await Promise.all(
      productIds.map((productId) => deleteCartItem(userId, productId))
    );
    dispatch(removeCartItemLocal(productIds));
    return productIds;
  }
);
const CartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: [],
    totalItem: 0,
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    addCartItemLocal: (state, action) => {
      const { newItem, qty } = action.payload;
      const existing = state.cart.find(
        (c) => c.productId === newItem.productId
      );
      if (existing) {
        qty ? (existing.quantity += qty) : (existing.quantity += 1);
      } else {
        state.cart.push({
          productId: newItem.productId,
          quantity: qty ? qty : 1,
        });
      }
      state.totalItem = state.cart.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      state.successMessage = "Thêm vào giỏ hàng thành công";
    },
    updateQuantityLocal: (state, action) => {
      const { id, quantity } = action.payload;

      const product = state.cart.find((c) => c.productId === id);
      if (product) product.quantity = quantity;
    },
    removeCartItemLocal: (state, action) => {
      const productIds = action.payload;
      state.cart = state.cart.filter((c) => !productIds.includes(c.productId));
      state.totalItem = state.cart.length;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
    clearCart: (state) => {
      state.totalItem = 0;
      state.cart = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        }));
        state.totalItem = state.cart.length;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addToCartItem.fulfilled, (state) => {
        state.totalItem = state.cart.length; // Cập nhật lại totalItem
        state.successMessage = "Thêm vào giỏ hàng thành công";
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        const deleteIds = action.payload;
        state.cart = state.cart.filter((c) => !deleteIds.includes(c.productId));
        state.totalItem = state.cart.length;
      });
  },
});

export const {
  addCartItemLocal,
  updateQuantityLocal,
  removeCartItemLocal,
  clearSuccessMessage,
  clearCart,
} = CartSlice.actions;
export default CartSlice.reducer;
