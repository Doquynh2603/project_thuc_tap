import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { addToCartItem } from "../store/slices/cartSlice";
export const useAddtoCart = () => {
  const dispatch = useDispatch();
  const handleAddToCart = useCallback(
    (userId, productId, qty) => {
      dispatch(addToCartItem({ userId, productId, qty }));
    },
    [dispatch]
  );
  return handleAddToCart;
};
