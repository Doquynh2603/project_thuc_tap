import { useState, useEffect } from "react";
import { updateQuantity } from "../store/slices/cartSlice";
import { TextField } from "@mui/material";

const QuantityField = ({ item, product, userId, dispatch }) => {
  const [inputValue, setInputValue] = useState(item.quantity);

  // Nếu prop item.quantity thay đổi từ ngoài (fetch lại), đồng bộ vào input
  useEffect(() => {
    setInputValue(item.quantity);
  }, [item.quantity]);

  const handleChange = (e) => {
    setInputValue(e.target.value); // Cho phép gõ tự do, kể cả ""
  };

  const handleBlur = () => {
    const parsed = Number(inputValue);

    // Nếu người dùng để trống hoặc nhập số không hợp lệ
    if (isNaN(parsed) || parsed < 1) {
      setInputValue(item.quantity); // reset lại
      return;
    }

    const validQuantity = Math.min(parsed, product.stock);
    if (validQuantity !== item.quantity) {
      dispatch(
        updateQuantity({
          userId,
          id: item.productId,
          quantity: validQuantity,
        })
      );
    }
  };

  return (
    <TextField
      type="number"
      value={inputValue}
      onChange={handleChange}
      onBlur={handleBlur}
      inputProps={{
        min: 1,
        max: product.stock,
        style: { textAlign: "center", width: "60px" },
      }}
      size="small"
    />
  );
};
export default QuantityField;
