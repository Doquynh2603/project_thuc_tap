import {
  Box,
  Container,
  InputAdornment,
  TextField,
  Typography,
  IconButton,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";
import { Email, Lock, Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearMessage, login } from "../../store/slices/authSlice";
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { message, error } = useSelector((state) => state.auth);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    console.log("dữ liệu lấy được từ form", data);

    dispatch(login({ email: data.email, password: data.password }));
  };
  const handleClose = async (event, reason, isSuccess) => {
    if (reason === "clickaway") return;
    dispatch(clearMessage());
    if (isSuccess) {
      navigate("/");
    }
  };
  return (
    <Container
      maxWidth={false}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#f7f9fc",
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 400, // vẫn giữ form gọn lại nếu muốn
          backgroundColor: "#fff",
          p: 3,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Welcome to E-com
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Sign in to continue
        </Typography>

        {/* form */}
        <form style={{ width: "100%" }} onSubmit={handleSubmit(onSubmit)}>
          {/* email */}
          <TextField
            fullWidth
            margin="normal"
            placeholder="Your Email"
            {...register("email", { required: "Email is required" })}
            error={!!errors.email}
            helperText={errors.email?.message}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email fontSize="smail" />
                </InputAdornment>
              ),
            }}
          />
          {/* password */}
          <TextField
            fullWidth
            margin="normal"
            placeholder="Password"
            type={showPassword ? "text" : "password"}
            {...register("password", { required: "Password is required" })}
            error={!!errors.password}
            helperText={errors.password?.message}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock fontSize="smail" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          {/* Sign in button */}
          <Button
            fullWidth
            type="submit"
            variant="contained"
            sx={{
              mt: 2,
              backgroundColor: "#4dabf7",
              "&:hover": { backgroundColor: "#1e90ff" },
            }}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing In..." : "Sign In"}
          </Button>
        </form>
        {/* Thông báo thành công */}
        <Snackbar
          open={!!message}
          autoHideDuration={2000}
          onClose={(e, reason) => handleClose(e, reason, true)}
        >
          <Alert
            onClose={(e, reason) => handleClose(e, reason, true)}
            severity="success"
          >
            {message}
          </Alert>
        </Snackbar>

        {/* Thông báo thất bại */}
        <Snackbar
          open={!!error}
          autoHideDuration={2000}
          onClose={(e, reason) => handleClose(e, reason, false)}
        >
          <Alert
            onClose={(e, reason) => handleClose(e, reason, false)}
            severity="error"
          >
            {error}
          </Alert>
        </Snackbar>
        <Typography
          variant="body2"
          color="primary"
          sx={{ mb: 1, cursor: "pointer" }}
        >
          Forgot Password?
        </Typography>
        <Typography variant="body2">
          Don't have an account?{" "}
          <Typography
            component="span"
            variant="body2"
            color="primary"
            sx={{ cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Register
          </Typography>
        </Typography>
      </Box>
    </Container>
  );
};
export default Login;
