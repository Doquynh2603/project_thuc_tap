import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  IconButton,
  Rating,
  Tooltip,
  Typography,
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";
import { useAddtoCart } from "../../untils/handleAddToCard";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
import { useDispatch, useSelector } from "react-redux";
import { setCheckOutData } from "../../store/slices/orderSlice";
const ProductCard = ({ product }) => {
  const userId = useSelector((state) => state.auth.user?.uid);
  const qty = 1;
  const addToCart = useAddtoCart();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleBuy = async (productId) => {
    dispatch(
      setCheckOutData({
        from: "home",
        selectedProductId: [{ productId: productId, quantity: 1 }],
      })
    );
    navigate("/checkout");
  };
  return (
    <Card
      sx={{
        minHeight: 350,
        width: 250,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Link
        to={`/product/${product.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <CardActionArea>
          <CardMedia
            component="img"
            height="140"
            image={`/assets/Product/${product.id}/${product.images[0]}.jpg`}
            alt={product.name}
            sx={{
              height: 180,
              width: "100%",
              objectFit: "cover",
            }}
          />
          <CardContent sx={{ flexGrow: 1, minHeight: 120 }}>
            <Typography gutterBottom variant="h5" component="div" noWrap>
              {product.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {product.price} VND
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <Rating name="single-star" value={1} readOnly max={1} />
              {product.rating} stars
            </Typography>
          </CardContent>
        </CardActionArea>
      </Link>
      <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
        <Tooltip title="Thêm vào giỏ hàng">
          <IconButton
            size="small"
            color="primary"
            onClick={() => addToCart(userId, product.id, qty)}
          >
            <AddShoppingCartOutlinedIcon />
          </IconButton>
        </Tooltip>
        <Button
          size="small"
          color="primary"
          onClick={() => handleBuy(product.id)}
        >
          Mua ngay
        </Button>
      </CardActions>
    </Card>
  );
};
export default ProductCard;
