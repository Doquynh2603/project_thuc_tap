import { useDispatch, useSelector } from "react-redux";
import { clearSuccessMessage } from "../store/slices/cartSlice";
import { Alert, Snackbar } from "@mui/material";
const CartSuccessAlert = () => {
  const successMessage = useSelector((state) => state.cart.successMessage);
  const dispatch = useDispatch();

  const handleClose = () => {
    dispatch(clearSuccessMessage());
  };

  return (
    <Snackbar
      open={!!successMessage}
      autoHideDuration={3000}
      onClose={handleClose}
      anchorOrigin={{ vertical: "center", horizontal: "center" }}
    >
      <Alert
        onClose={handleClose}
        severity="success"
        sx={{ minWidth: 300, textAlign: "center" }}
      >
        {successMessage}
      </Alert>
    </Snackbar>
  );
};
export default CartSuccessAlert;
