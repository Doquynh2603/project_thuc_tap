import {
  Alert,
  Backdrop,
  Box,
  Button,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  clearMessage,
  fetchUser,
  updateUser,
} from "../../store/slices/authSlice";

const Information = () => {
  const { user, loading, error, message } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (!user?.uid) {
      dispatch(fetchUser());
    }
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      reset({
        fullname: user.fullname || "",
        phone: user.phone || "",
        address: user.address || "",
        email: user.email,
      });
    }
  }, [user, reset]);

  const onSubmit = async (data) => {
    try {
      await dispatch(updateUser({ userId: user.uid, data })).unwrap();
    } catch (err) {
      console.error("Lỗi khi cập nhật:", err);
    }
  };
  const handleCloseSnackbar = () => {
    dispatch(clearMessage());
  };
  return (
    <Box sx={{ maxWidth: 600, mx: "auto", p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Trang cá nhân
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Box sx={{ mb: 2 }}>
          <TextField
            fullWidth
            label="Họ và tên"
            {...register("fullname")}
            defaultValue={user.fullname || ""}
          />
        </Box>
        <Box sx={{ mb: 2 }}>
          <TextField
            fullWidth
            label="Số điện thoại"
            {...register("phone")}
            defaultValue={user.phone || ""}
          />
        </Box>
        <Box sx={{ mb: 2 }}>
          <TextField
            fullWidth
            label="Địa chỉ"
            {...register("address")}
            defaultValue={user.address || ""}
          />
        </Box>
        <Box sx={{ mb: 2 }}>
          <TextField
            fullWidth
            label="Email"
            {...register("email")}
            defaultValue={user.email || ""}
          />
        </Box>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={loading}
        >
          Lưu thay đổi
        </Button>
      </form>
      {/* Thông báo thành công */}
      <Snackbar
        open={!!message}
        autoHideDuration={2000}
        onClose={handleCloseSnackbar}
        sx={{ zIndex: 9999 }}
      >
        <Alert severity="success">{message}</Alert>
      </Snackbar>

      <Snackbar
        open={!!error}
        autoHideDuration={2000}
        onClose={handleCloseSnackbar}
        sx={{ zIndex: 9999 }}
      >
        <Alert severity="error">{error}</Alert>
      </Snackbar>
    </Box>
  );
};
export default Information;
