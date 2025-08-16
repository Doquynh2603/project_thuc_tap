import {
  Alert,
  Backdrop,
  Box,
  Button,
  CardMedia,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { getCurrentUser } from "../../services/userService";
import { Controller, useForm } from "react-hook-form";
import { createOrder } from "../../services/orderService";
import { useNavigate } from "react-router-dom";
import { removeCartItem } from "../../store/slices/cartSlice";
import { fetchUser } from "../../store/slices/authSlice";

const tableCellStyled = {
  color: "#22262A",
  fontFamily: "Poppins,sans-serif",
};

const boxStyled1 = {
  flex: "1 1 100%",
  minWidth: 0, // cho phép co lại khi màn hình nhỏ
  "@media (min-width: 900px)": {
    flex: "1 1 0",
    minWidth: "300px", // chỉ áp dụng khi rộng
  },
};

const boxStyled2 = {
  borderRadius: 2,
  boxShadow: 2,
  border: "1px solid #e0e0e0",
  p: 2,
  display: "flex",
  flexDirection: "column",
};

const boxStyled3 = {
  display: "flex",
  alignItems: "center",
  mb: 1,
  justifyContent: "space-between",
};

const Order = () => {
  const { from, selectedProductId } = useSelector(
    (state) => state.orders.checkOutData
  );
  const user = useSelector((state) => state.auth.user);
  const userId = user?.uid;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.products.products);
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      fullname: "",
      phone: "",
      address: "",
      shippingMethod: "standard",
      paymentMethod: "cod",
    },
  });
  let checkOutItems = [];
  if (from === "home" || from === "productDetail") {
    const productInfo = products.find(
      (product) => product.id === selectedProductId[0].productId
    );
    if (productInfo) {
      checkOutItems = [
        { ...productInfo, quantity: selectedProductId[0].quantity },
      ];
    }
  } else if (from === "cart") {
    checkOutItems = selectedProductId.map((item) => {
      const productInfo = products.find(
        (product) => product.id === item.productId
      );
      return {
        ...productInfo,
        quantity: item.quantity,
      };
    });
  }
  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }
    dispatch(fetchUser());
    console.log("fetchUser được gọi");
  }, [userId, dispatch, navigate]);
  useEffect(() => {
    // Khi dữ liệu người dùng được lấy thành công, reset form
    if (user) {
      reset({
        fullname: user.fullname,
        phone: user.phone,
        address: user.address,
        shippingMethod: "standard",
        paymentMethod: "cod",
      });
    }
  }, [user, reset]);

  const shippingFee = 30000;
  const subTotal = checkOutItems
    .map((item) => item.price * item.quantity)
    .reduce((sum, item) => sum + item, 0);
  const [success, setSuccess] = useState(false);
  const onSubmit = async (formData) => {
    const orderData = {
      shippingFee: shippingFee,
      status: "Pending",
      shippingAddress: {
        fullname: formData.fullname,
        phone: formData.phone,
        address: formData.address,
      },
      shippingMethod: formData.shippingMethod,
      paymentMethod: formData.paymentMethod,
      products: checkOutItems.map((product) => ({
        productId: product.id,
        qty: product.quantity,
      })),
    };
    console.log("Form Data gửi lên firestore: ", orderData);
    try {
      await createOrder(userId, orderData);
      if (from === "cart") {
        const ids = selectedProductId.map((id) => id.productId);
        console.log("mảng các ids bị loại bỏ khỏi giỏ hàng sau khi mua", ids);

        dispatch(removeCartItem({ userId, productIds: ids }));
      }

      setSuccess(true);
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.error("Đặt hàng thất bại", error);
    }
  };
  return (
    <Box sx={{ maxWidth: "100%", overflowX: "hidden" }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="left" sx={{ fontSize: 18, ...tableCellStyled }}>
                PRODUCT
              </TableCell>
              <TableCell align="left" sx={{ fontSize: 18, ...tableCellStyled }}>
                UNIT PRICE
              </TableCell>
              <TableCell align="left" sx={{ fontSize: 18, ...tableCellStyled }}>
                QTY
              </TableCell>
              <TableCell align="left" sx={{ fontSize: 18, ...tableCellStyled }}>
                PRICE
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {checkOutItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell align="left">
                  <Box
                    sx={{
                      display: "inline-flex",
                      gap: 4,
                      alignItems: "center",
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={`/assets/Product/${item.id}/${item.images[0]}.jpg`}
                      sx={{
                        width: 140,
                        height: 70,
                        objectFit: "cover",
                        borderRadius: 1,
                      }}
                    />
                    <Typography sx={{ fontSize: 16, ...tableCellStyled }}>
                      {item.name}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell
                  align="left"
                  sx={{ fontSize: 16, ...tableCellStyled }}
                >
                  {item.price} VND
                </TableCell>
                <TableCell
                  align="left"
                  sx={{ fontSize: 16, ...tableCellStyled }}
                >
                  {item.quantity}
                </TableCell>
                <TableCell
                  align="left"
                  sx={{ fontSize: 16, ...tableCellStyled }}
                >
                  {item.price * item.quantity} VND
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 3,
            mt: 7,
            p: 3, // thay cho ml để tránh tràn
            boxSizing: "border-box",
          }}
        >
          {/* Shipping Address */}
          <Box sx={{ flex: 1, ...boxStyled1, mb: 3 }}>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: 18,
                ...tableCellStyled,
              }}
            >
              Shipping Address
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                mt: 4,
                gap: 4,
              }}
            >
              <Controller
                name="fullname"
                control={control}
                rules={{ required: "Vui lòng nhập họ và tên" }}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    label="Name"
                    fullWidth
                    error={!!error}
                    helperText={error ? error.message : ""}
                  />
                )}
              />
              <Controller
                name="phone"
                control={control}
                rules={{
                  required: "Vui lòng nhập số điện thoại",
                  pattern: {
                    value: /^(0[0-9]{9})$/, // bắt đầu bằng 0, tổng 10 số
                    message: "Số điện thoại không hợp lệ (phải đủ 10 số)",
                  },
                }}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    label="Phone"
                    fullWidth
                    error={!!error}
                    helperText={error ? error.message : ""}
                  />
                )}
              />
              <Controller
                name="address"
                control={control}
                rules={{ required: "Vui lòng nhập địa chỉ nhận hàng" }}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    label="Address"
                    fullWidth
                    error={!!error}
                    helperText={error ? error.message : ""}
                  />
                )}
              />
            </Box>
          </Box>

          {/* Shipping Methods */}
          <Box sx={{ flex: 1, ...boxStyled1 }}>
            <FormControl>
              <FormLabel
                sx={{
                  fontWeight: "bold",
                  fontSize: 18,
                  ...tableCellStyled,
                }}
              >
                Shipping Methods
              </FormLabel>
              <Controller
                name="shippingMethod"
                control={control}
                render={({ field }) => (
                  <RadioGroup {...field} sx={{ mt: 4 }}>
                    <FormControlLabel
                      value="standard"
                      control={<Radio />}
                      label="Standard Shipping"
                    />
                    <FormControlLabel
                      value="express"
                      control={<Radio />}
                      label="Express Shipping"
                    />
                    <FormControlLabel
                      value="instant"
                      control={<Radio />}
                      label="Instant Shipping"
                    />
                  </RadioGroup>
                )}
              />
            </FormControl>
          </Box>

          {/* Payment Methods */}
          <Box sx={{ flex: 1, ...boxStyled1 }}>
            <FormControl>
              <FormLabel
                sx={{
                  fontWeight: "bold",
                  fontSize: 18,
                  ...tableCellStyled,
                }}
              >
                Payment Methods
              </FormLabel>
              <Controller
                name="paymentMethod"
                control={control}
                render={({ field }) => (
                  <RadioGroup {...field} sx={{ mt: 4 }}>
                    <FormControlLabel
                      value="cod"
                      control={<Radio />}
                      label="Thanh toán khi nhận hàng"
                    />
                    <FormControlLabel
                      value="online"
                      control={<Radio />}
                      label="Thanh toán trực tuyến"
                    />
                    <FormControlLabel
                      value="card"
                      control={<Radio />}
                      label="Thanh toán thẻ"
                    />
                  </RadioGroup>
                )}
              />
            </FormControl>
          </Box>
        </Box>

        {/* Payment Details */}
        <Box sx={{ flex: 1, ...boxStyled1, mt: 5, p: 3 }}>
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: 18,
              ...tableCellStyled,
            }}
          >
            Payment Details
          </Typography>
          <Box sx={{ width: "100%", ...boxStyled2, mt: 4 }}>
            <Box sx={boxStyled3}>
              <Typography sx={{ fontSize: 16, ...tableCellStyled }}>
                SubTotal
              </Typography>
              <Typography sx={{ fontSize: 16, ...tableCellStyled }}>
                {subTotal} VND
              </Typography>
            </Box>
            <Box sx={boxStyled3}>
              <Typography sx={{ fontSize: 16, ...tableCellStyled }}>
                Shipping
              </Typography>
              <Typography sx={{ fontSize: 16, ...tableCellStyled }}>
                {shippingFee} VND
              </Typography>
            </Box>
            <Divider
              sx={{
                borderStyle: "dashed",
                borderColor: "#EBF0FF",
                borderBottomWidth: 2,
              }}
            />
            <Box sx={boxStyled3}>
              <Typography
                sx={{
                  fontSize: 17,
                  ...tableCellStyled,
                }}
              >
                Total Price
              </Typography>
              <Typography
                sx={{
                  fontSize: 17,
                  ...tableCellStyled,
                  color: "#40BFFF",
                }}
              >
                {subTotal + shippingFee} VND
              </Typography>
            </Box>
            <Button
              type="submit"
              sx={{ fontWeight: "bold", fontFamily: "Poppins,sans-serif" }}
            >
              Đặt hàng
            </Button>
          </Box>
        </Box>
      </form>
      <Backdrop open={success} sx={{ zIndex: 9999 }}>
        <Alert security="success" sx={{ fontSize: 18 }}>
          Đặt hàng thành công!
        </Alert>
      </Backdrop>
    </Box>
  );
};

export default Order;
