import { Fragment, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  Collapse,
  Divider,
  IconButton,
  Paper,
  Snackbar,
  Step,
  StepLabel,
  Stepper,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tabs,
  Toolbar,
  Typography,
} from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CancelIcon from "@mui/icons-material/Cancel";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useDispatch, useSelector } from "react-redux";
import {
  clearMessageOrder,
  fetchOrders,
  updateOrderStatus,
} from "../../store/slices/orderSlice";
import { Link } from "react-router-dom";

const steps = ["Pending", "Packing", "Shipping", "Delivered"];
const statusMap = {
  pending: 0,
  packing: 1,
  shipping: 2,
  delivered: 3,
};
const tabLabels = ["All", ...steps, "Canceled"];
const typographyStyled = {
  color: "#223263",
  fontFamily: "Poppins,sans-serif",
  fontWeight: "bold",
  mb: 1,
};
const boxStyled1 = {
  flex: "1 1 100%",
  minWidth: "300px",
  "@media (min-width: 900px)": {
    flex: "1 1 0",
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

const StatusOrder = ({ status }) => {
  const activeStep = statusMap[status.toLowerCase()] ?? 0;

  if (status.toLowerCase() === "canceled") {
    return (
      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Typography
          sx={{
            color: "#FF5733",
            fontFamily: "Poppins,sans-serif",
            fontWeight: "bold",
            fontSize: 18,
          }}
        >
          Đơn hàng đã bị hủy
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 3 }}>
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label, index) => (
          <Step
            key={label}
            completed={
              status.toLowerCase() === "delivered" || index <= activeStep
            }
          >
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

const Row = ({ order }) => {
  const [open, setOpen] = useState(false);
  const products = order.products;
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.auth.user?.uid);
  const message = useSelector((state) => state.orders.message);
  const subtotal = products
    .map((product) => product.price * product.qty)
    .reduce((sum, p) => sum + p, 0);

  const handleCancel = async () => {
    if (
      order.status.toLowerCase() === "pending" ||
      order.status.toLowerCase() === "packing"
    ) {
      await dispatch(
        updateOrderStatus({ userId, order: order, status: "Canceled" })
      );
    }
  };
  const handleCloseSnackbar = () => {
    dispatch(clearMessageOrder());
  };
  return (
    <Fragment>
      <Snackbar
        open={!!message}
        autoHideDuration={2000}
        onClose={handleCloseSnackbar}
        sx={{
          position: "fixed",
          top: "50%",
          left: "50%",
          // transform: "translate(-50%, -50%)",
          zIndex: 9999,
        }}
      >
        <Alert severity="success">{message}</Alert>
      </Snackbar>
      <TableRow sx={{ "& > *": { borderBottom: "unset" } }}>
        <TableCell>
          <IconButton size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row">
          {order.createAt}
        </TableCell>
        <TableCell align="center">{order.status}</TableCell>
        <TableCell align="center">{order.products.length}</TableCell>
        <TableCell align="center">
          {(subtotal + order.shippingFee).toLocaleString()} VND
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={5}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography sx={{ fontSize: 24, ...typographyStyled }}>
                Chi tiết đơn hàng
              </Typography>
              <StatusOrder status={order.status} />
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 5,
                  mt: 3,
                }}
              >
                <Box sx={boxStyled1}>
                  <Typography sx={{ fontSize: 17, ...typographyStyled }}>
                    Product
                  </Typography>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    {products.map((product) => (
                      <Card
                        sx={{ display: "flex", width: "100%" }}
                        key={product.id}
                      >
                        <CardMedia
                          component="img"
                          image={`/assets/Product/${product.id}/${product.images[0]}.jpg`}
                          sx={{ width: 100, padding: 2 }}
                        />
                        <CardContent>
                          <Typography
                            component="div"
                            sx={{ fontSize: 15, ...typographyStyled }}
                          >
                            {product.name || "Sản phẩm không xác định"}
                          </Typography>
                          <Typography
                            component="div"
                            sx={{
                              color: "#40BFFF",
                              fontFamily: "Poppins,sans-serif",
                              fontSize: 15,
                              fontWeight: "bold",
                              mt: 2,
                            }}
                          >
                            {(product.price || 0).toLocaleString()} VND
                          </Typography>
                        </CardContent>
                      </Card>
                    ))}
                  </Box>
                </Box>
                <Box sx={boxStyled1}>
                  <Typography sx={{ fontSize: 17, ...typographyStyled }}>
                    Shipping Address
                  </Typography>
                  <Box sx={boxStyled2}>
                    <Box sx={boxStyled3}>
                      <Typography sx={{ fontSize: 15, ...typographyStyled }}>
                        Name:
                      </Typography>
                      <Typography sx={{ fontSize: 15, ...typographyStyled }}>
                        {order.shippingAddress.fullname}
                      </Typography>
                    </Box>
                    <Box sx={boxStyled3}>
                      <Typography sx={{ fontSize: 15, ...typographyStyled }}>
                        Phone:
                      </Typography>
                      <Typography sx={{ fontSize: 15, ...typographyStyled }}>
                        {order.shippingAddress.phone}
                      </Typography>
                    </Box>
                    <Box sx={boxStyled3}>
                      <Typography
                        sx={{
                          whiteSpace: "nowrap",
                          mr: 1,
                          ...typographyStyled,
                        }}
                      >
                        Address:
                      </Typography>
                      <Typography
                        sx={{
                          maxWidth: "60%",
                          wordBreak: "break-word",
                          textAlign: "right",
                          ...typographyStyled,
                        }}
                      >
                        {order.shippingAddress.address}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Box sx={boxStyled1}>
                  <Typography sx={{ fontSize: 17, ...typographyStyled }}>
                    Payment Details
                  </Typography>
                  <Box sx={boxStyled2}>
                    <Box sx={boxStyled3}>
                      <Typography sx={{ fontSize: 15, ...typographyStyled }}>
                        Items({products.length})
                      </Typography>
                      <Typography sx={{ fontSize: 15, ...typographyStyled }}>
                        {subtotal.toLocaleString()} VND
                      </Typography>
                    </Box>
                    <Box sx={boxStyled3}>
                      <Typography sx={{ fontSize: 15, ...typographyStyled }}>
                        Shipping
                      </Typography>
                      <Typography sx={{ fontSize: 15, ...typographyStyled }}>
                        {order.shippingFee.toLocaleString()} VND
                      </Typography>
                    </Box>
                    <Divider
                      sx={{
                        borderStyle: "dashed",
                        mb: 2,
                        borderColor: "#EBF0FF",
                        borderBottomWidth: 2,
                      }}
                    />
                    <Box sx={boxStyled3}>
                      <Typography
                        sx={{
                          fontSize: 17,
                          ...typographyStyled,
                        }}
                      >
                        Total Price
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 17,
                          ...typographyStyled,
                          color: "#40BFFF",
                        }}
                      >
                        {(subtotal + order.shippingFee).toLocaleString()} VND
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                {(order.status.toLowerCase() === "pending" ||
                  order.status.toLowerCase() === "packing") && (
                  <Box
                    sx={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "center",
                      mt: 3,
                    }}
                  >
                    <Button
                      variant="contained"
                      startIcon={<CancelIcon fontSize="small" />}
                      sx={{
                        textTransform: "none",
                        borderRadius: "3px",
                        fontWeight: 500,
                        backgroundColor: "#FF5733",
                      }}
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </Box>
                )}
              </Box>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </Fragment>
  );
};

const MyOrders = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.orders);
  const userId = useSelector((state) => state.auth.user?.uid);
  useEffect(() => {
    if (userId) {
      dispatch(fetchOrders(userId));
    }
  }, [dispatch, userId]);

  const [value, setValue] = useState(0);

  const filterOrder = () => {
    switch (value) {
      case 0:
        return orders;
      case 1:
        return orders.filter(
          (order) => order.status.toLowerCase() === "pending"
        );
      case 2:
        return orders.filter(
          (order) => order.status.toLowerCase() === "packing"
        );
      case 3:
        return orders.filter(
          (order) => order.status.toLowerCase() === "shipping"
        );
      case 4:
        return orders.filter(
          (order) => order.status.toLowerCase() === "delivered"
        );
      case 5:
        return orders.filter(
          (order) => order.status.toLowerCase() === "canceled"
        );
      default:
        return orders;
    }
  };
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const startIndex = page * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentOrder = filterOrder().slice(startIndex, endIndex);
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(0);
  };
  if (loading) {
    return <Box sx={{ textAlign: "center", mt: 4 }}>Đang tải đơn hàng...</Box>;
  }

  return (
    <Box>
      <Toolbar
        sx={{
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
          bgcolor: "background.paper",
        }}
      >
        <Typography
          sx={{ flex: "1 1 100%" }}
          id="tableTitle"
          variant="h6"
          component="div"
        >
          My Orders
        </Typography>
        <Box
          sx={{
            maxWidth: { xs: 320, sm: 470 },
            bgcolor: "background.paper",
          }}
        >
          <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons
            allowScrollButtonsMobile
            aria-label="scrollable force tabs example"
          >
            {tabLabels.map((label) => (
              <Tab label={label} key={label} />
            ))}
          </Tabs>
        </Box>
      </Toolbar>
      <Divider sx={{ mt: 2, mb: 2 }} />
      {filterOrder().length === 0 ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            height: "60vh",
          }}
        >
          <Box
            component="img"
            src="/assets/icon/orders.png"
            alt="description"
            sx={{
              width: 200,
              height: 200,
              borderRadius: 1,
              mb: 2,
            }}
          />
          <Typography variant="h6" color="text.secondary">
            Bạn chưa có đơn hàng nào cả
          </Typography>
        </Box>
      ) : (
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer>
            <Table stickyHeader aria-label="stick table">
              <TableHead>
                <TableRow>
                  <TableCell />
                  <TableCell>Order At</TableCell>
                  <TableCell align="center">Order Status</TableCell>
                  <TableCell align="center">Items</TableCell>
                  <TableCell align="center">Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {currentOrder.map((order) => (
                  <Row key={order.id} order={order} />
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 15]}
            component="div"
            rowsPerPage={rowsPerPage}
            count={filterOrder().length}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      )}
    </Box>
  );
};

export default MyOrders;
