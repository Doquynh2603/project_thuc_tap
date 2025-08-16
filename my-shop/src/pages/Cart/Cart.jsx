import { useDispatch, useSelector } from "react-redux";
import { removeCartItem, updateQuantity } from "../../store/slices/cartSlice";
import {
  Box,
  Button,
  Checkbox,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveSharpIcon from "@mui/icons-material/RemoveSharp";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import QuantityField from "../../components/TextField";
import { setCheckOutData } from "../../store/slices/orderSlice";

const columns = [
  { id: "checkbox", label: "", minWidth: 50 }, // Checkbox
  { id: "product", label: "Product", minWidth: 200, align: "center" },
  { id: "unitPrice", label: "Unit Price", minWidth: 120, align: "center" },
  { id: "quantity", label: "Qty", minWidth: 200, align: "center" },
  { id: "totalPrice", label: "Price", minWidth: 120, align: "center" },
  { id: "action", label: "Action", minWidth: 100, align: "center" },
];
const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart } = useSelector((state) => state.cart);
  const { products } = useSelector((state) => state.products);

  const cartWithDetail = cart.map((cartItem) => {
    const product = products.find((p) => p.id === cartItem.productId);
    return {
      ...cartItem,
      product,
    };
  });
  console.log(cartWithDetail);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const startIndex = page * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentCart = cartWithDetail.slice(startIndex, endIndex);
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const userId = useSelector((state) => state.auth.user?.uid);
  const [selected, setSelected] = useState([]);
  const handleSelected = (event, id) => {
    event.stopPropagation();
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };
  console.log("cart: ", cart);

  const isSelected = (id) => selected.includes(id);

  const handleAllSelected = (event) => {
    if (event.target.checked) {
      const newselected = cart.map((c) => c.productId);
      setSelected(newselected);
    } else {
      setSelected([]);
    }
  };
  const handleBuy = async (selectedItems) => {
    if (!selectedItems || selectedItems.length === 0) return;
    console.log("selectedItems", selectedItems);

    dispatch(
      setCheckOutData({
        from: "cart",
        selectedProductId: selectedItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
        userId: userId,
      })
    );
    setSelected([]);
    navigate("/checkout");
  };
  const selectedTotal = cartWithDetail
    .filter((item) => selected.includes(item.productId))
    .reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const isAllSelected =
    cart.length > 0 && cart.every((item) => selected.includes(item.productId));
  return (
    <Box sx={{ width: "100%" }}>
      <Toolbar>
        {selected.length > 0 ? (
          <Typography
            sx={{ flex: "1 1 100%" }}
            color="inherit"
            variant="subtitle1"
            component="div"
          >
            {selected.length} mặt hàng được chọn
          </Typography>
        ) : (
          <Typography
            sx={{ flex: "1 1 100%" }}
            variant="h6"
            id="tableTitle"
            component="div"
          >
            Giỏ hàng
          </Typography>
        )}
        {selected.length > 0 && (
          <Tooltip title="Delete">
            <IconButton
              onClick={() => {
                console.log("danh sách id của sản phẩm được chọn", selected);

                dispatch(removeCartItem({ userId, productIds: selected }));

                setSelected([]);
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        )}
      </Toolbar>
      <Paper sx={{ width: "100%", overflow: "hidden" }}>
        <TableContainer sx={{ maxHeight: 300 }}>
          <Table stickyHeader aria-label="stick table">
            <TableHead>
              <TableRow>
                {/* <TableCell padding="checkbox">
                  <Checkbox
                    color="primary"
                    onChange={handleAllSelected}
                    checked={selected.length === cart.length}
                  />
                </TableCell>
                <TableCell align="center">Product</TableCell>
                <TableCell align="center">Unit Price</TableCell>
                <TableCell align="center">Qty</TableCell>
                <TableCell align="center">Price</TableCell>
                <TableCell align="center">Action</TableCell> */}

                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    style={{ minWidth: column.minWidth }}
                  >
                    {column.id === "checkbox" ? (
                      <Checkbox
                        color="primary"
                        onChange={handleAllSelected}
                        checked={isAllSelected}
                        disabled={cart.length === 0}
                      />
                    ) : (
                      column.label
                    )}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {currentCart.length > 0 ? (
                currentCart.map((item) => {
                  const isItemSelected = isSelected(item.productId);
                  const product = item.product;
                  return (
                    <TableRow key={item.productId} selected={isItemSelected}>
                      <TableCell
                        padding="checkbox"
                        style={{ minWidth: columns[0].minWidth }}
                      >
                        <Checkbox
                          color="primary"
                          checked={isItemSelected}
                          onChange={(event) =>
                            handleSelected(event, item.productId)
                          }
                        />
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{
                          minWidth: columns[1].minWidth,
                          whiteSpace: "nowrap",
                        }}
                      >
                        <Link
                          to={`/product/${item.productId}`}
                          style={{
                            display: "block",
                            textDecoration: "none",
                            color: "inherit",
                          }}
                        >
                          {product.name}
                        </Link>
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ minWidth: columns[2].minWidth }}
                      >
                        <Link
                          to={`/product/${item.productId}`}
                          style={{
                            display: "block",
                            textDecoration: "none",
                            color: "inherit",
                          }}
                        >
                          {product.price} VND
                        </Link>
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ minWidth: columns[3].minWidth }}
                      >
                        <IconButton
                          onClick={() => {
                            const newQty = item.quantity - 1;
                            dispatch(
                              updateQuantity({
                                userId,
                                id: item.productId,
                                quantity: newQty,
                              })
                            );
                            if (newQty === 0)
                              dispatch(
                                removeCartItem({
                                  userId,
                                  productIds: [item.productId],
                                })
                              );
                          }}
                          disabled={item.quantity < 1}
                        >
                          <RemoveSharpIcon fontSize="small" />
                        </IconButton>

                        <QuantityField
                          item={item}
                          product={product}
                          userId={userId}
                          dispatch={dispatch}
                        />

                        <IconButton
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                userId,
                                id: item.productId,
                                quantity: item.quantity + 1,
                              })
                            )
                          }
                          disabled={item.quantity >= product.stock}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ minWidth: columns[4].minWidth }}
                      >
                        <Link
                          to={`/product/${item.productId}`}
                          style={{
                            display: "block",
                            textDecoration: "none",
                            color: "inherit",
                          }}
                        >
                          {product.price * item.quantity} VND
                        </Link>
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ minWidth: columns[5].minWidth }}
                      >
                        <Tooltip title="Delete">
                          <IconButton
                            onClick={() => {
                              console.log("id của sản phẩm được chọn", item);

                              dispatch(
                                removeCartItem({
                                  userId,
                                  productIds: [item.productId],
                                })
                              );
                              // setSelected([]);
                              setSelected((prev) =>
                                prev.filter((id) => id !== item.productId)
                              );
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    <Typography>Giỏ hàng trống</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 15]}
          component="div"
          rowsPerPage={rowsPerPage}
          count={cartWithDetail.length}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "flex-end",
          mt: 4,
        }}
      >
        <Box
          sx={{
            width: 300,
            display: "flex",
            flexDirection: "column",
            gap: 4,
            mr: 10,
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography
              sx={{
                color: "#22262A",
                fontSize: 30,
                fontFamily: "Poppins,sans-serif",
              }}
            >
              Total
            </Typography>
            <Typography
              sx={{
                color: "#22262A",
                fontSize: 30,
                fontFamily: "Poppins,sans-serif",
              }}
            >
              {selectedTotal} VND
            </Typography>
          </Box>
          <Button
            sx={{ backgroundColor: "#33A0FF", borderRadius: 1.5 }}
            onClick={() =>
              handleBuy(
                cart.filter((item) => selected.includes(item.productId))
              )
            }
          >
            <Typography
              sx={{
                fontSize: 18,
                fontFamily: "Poppins,sans-serif",
                textTransform: "none",
                color: "#FFFFFF",
              }}
            >
              Check out
            </Typography>
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
export default Cart;
