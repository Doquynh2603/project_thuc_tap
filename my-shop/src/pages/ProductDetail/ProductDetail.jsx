import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "./index.css";
// import { fetchProductDetail } from "../../store/slices/productSlice";
import {
  Box,
  Button,
  Divider,
  IconButton,
  Rating,
  Tab,
  Tooltip,
  Typography,
} from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import { TabPanel } from "@mui/lab";
import { useAddtoCart } from "../../untils/handleAddToCard";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
import { setCheckOutData } from "../../store/slices/orderSlice";
const ProductDetail = () => {
  const { id } = useParams();

  const [value, setValue] = useState(0);
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.auth.user?.uid);
  const { products, loading, error } = useSelector((state) => state.products);
  const navigate = useNavigate();
  const selectedProduct = products.find((product) => product.id === id);
  const sliderRef = useRef(null); // tham chiếu đến slider để điều khiển
  const [currentSlider, setCurrentSlider] = useState(0);
  const [qty, setQty] = useState(1);
  const handleBuy = async (productId, qty) => {
    dispatch(
      setCheckOutData({
        from: "productDetail",
        selectedProductId: [{ productId: productId, quantity: qty }],
        userId: userId,
      })
    );
    navigate("/checkout");
  };
  // useEffect(() => {
  //   console.log("fetch Detail product");
  //   console.log("id lấy được từ Params: ", id);

  //   dispatch(fetchProductDetail(id));
  // }, [dispatch, id]);
  const handleChange = (e, newValue) => {
    setValue(newValue);
  };

  const settingsSlider = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    afterChange: (current) => setCurrentSlider(current), // cập nhật khi slider thay đổi
    ref: sliderRef,
  };
  // xử lý khi nhập vào thumbnail
  const handleClickThumbnail = (index) => {
    setCurrentSlider(index);
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(index); // điều hướng đến slider tương ứng
    }
  };
  console.log(selectedProduct);
  const addToCart = useAddtoCart();
  if (loading) return <div>Loading....</div>;
  if (error) return null;
  if (!selectedProduct) return <div>Không tìm thấy sản phẩm</div>;
  return (
    <Box sx={{ margin: "20px 0 auto", padding: "20px" }}>
      <Box sx={{ display: "flex", gap: "20px" }}>
        {/* Slider và thumbnail */}
        <Box sx={{ flex: 1 }}>
          <Slider
            {...settingsSlider}
            style={{ maxWidth: "350px", margin: "0 auto" }}
          >
            {selectedProduct.images.map((image, index) => (
              <Box
                key={index}
                style={{ display: "flex", justifyContent: "center" }}
              >
                <img
                  src={`/assets/Product/${selectedProduct.id}/${image}.jpg`}
                  alt={selectedProduct.name}
                  style={{
                    width: "320px",
                    height: "240px",
                    objectFit: "contain",
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    margin: "0 auto",
                    display: "block",
                  }}
                />
              </Box>
            ))}
          </Slider>
          <Box
            sx={{
              display: "flex",
              gap: "10px",
              marginTop: "10px",
              justifyContent: "center",
            }}
          >
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={`/assets/Product/${selectedProduct.id}/${image}.jpg`}
                alt={`${selectedProduct.name} thumbnail ${index}`}
                style={{
                  width: "60px",
                  height: "45px",
                  objectFit: "cover",
                  border:
                    index === currentSlider
                      ? "2px solid blue"
                      : "2px solid transparent",
                  cursor: "pointer",
                }}
                onClick={() => handleClickThumbnail(index)}
              />
            ))}
          </Box>
        </Box>
        {/* Thông tin sản phẩm */}
        <Box sx={{ flex: 2 }}>
          <Typography
            variant="h3"
            gutterBottom
            sx={{
              fontFamily: "Poppins,sans-serif",
              color: "#22262A",
            }}
          >
            {selectedProduct.name}
          </Typography>
          <Box
            sx={{ display: "flex", alignItems: "center", gap: "10px", mb: 2 }}
          >
            <Rating
              name="half-rating-read"
              value={selectedProduct.rating}
              precision={0.5}
              readOnly
            />
            <Typography
              sx={{ color: "#C1C8CE", fontFamily: "Proxima Nova,sans-serif" }}
            >
              {selectedProduct.ratingcount} reviews
            </Typography>
          </Box>
          <Divider
            // variant="middle"
            sx={{ borderBottomColor: "#F6F7F8", borderBottomWidth: "2.13px" }}
          />
          <Box sx={{ padding: "25px 25px 0px 0px" }}>
            <Typography
              variant="h4"
              gutterBottom
              sx={{
                fontFamily: "Poppins,sans-serif",
                color: "#40BFFF",
                fontSize: "20",
                fontWeight: "bold",
              }}
            >
              {selectedProduct.price} VND
            </Typography>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "Poppins,sans-serif",
                  color: "#262626",
                  marginBottom: "10px",
                }}
              >
                Số lượng còn lại: {selectedProduct.stock}
              </Typography>
              <Typography
                variant="h6"
                sx={{ fontFamily: "Poppins,sans-serif", color: "#262626" }}
              >
                Số lượng đã bán: {selectedProduct.sold}
              </Typography>
            </Box>
            <Divider
              sx={{
                borderBottomColor: "#F6F7F8",
                borderBottomWidth: "2.13px",
                marginTop: "30px",
              }}
            />
            <Box
              sx={{
                display: "flex",
                gap: 1,
                padding: "25px 0px",
              }}
            >
              {/* <IconButton size="small" color="primary"> */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#f8f9fa", // màu nền nhạt
                  borderRadius: 2,
                }}
              >
                <IconButton
                  size="small"
                  onClick={() => (qty > 2 ? setQty(qty - 1) : setQty(1))}
                >
                  <RemoveIcon size="small" />
                </IconButton>
                <Typography
                  variant="body1"
                  sx={{ mx: 2, minWidth: 20, textAlign: "center" }}
                >
                  {qty}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() =>
                    qty < selectedProduct.stock
                      ? setQty(qty + 1)
                      : setQty(selectedProduct.stock)
                  }
                >
                  <AddIcon size="small" />
                </IconButton>
              </Box>
              <Tooltip title="Thêm vào giỏ hàng">
                <Button
                  size="small"
                  sx={{
                    backgroundColor: "#EAF4FD",
                    width: "70px",
                    height: "48px",
                    justifyContent: "center",
                    display: "flex",
                    textTransform: "none",
                  }}
                  onClick={() => addToCart(userId, selectedProduct.id, qty)}
                >
                  <AddShoppingCartOutlinedIcon />
                </Button>
              </Tooltip>

              <Button
                size="small"
                sx={{
                  backgroundColor: "#EAF4FD",
                  width: "120px",
                  height: "48px",
                  justifyContent: "center",
                  textTransform: "none",
                }}
                onClick={() => handleBuy(selectedProduct.id, qty)}
              >
                <Typography sx={{ fontFamily: "Proxima Nova,sans-serif" }}>
                  Mua ngay
                </Typography>
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box>
        <TabContext value={value}>
          <Box
            sx={{
              borderBottom: 1,
              borderColor: "divider",
            }}
          >
            <TabList onChange={handleChange}>
              <Tab
                label="Product Information"
                value={0}
                sx={{
                  fontFamily: "Poppins,sans-serif",
                  textTransform: "none",
                  fontSize: "18px",
                }}
              />
              <Tab
                label="Reviews"
                value={1}
                sx={{
                  fontFamily: "Poppins,sans-serif",
                  textTransform: "none",
                  fontSize: "18px",
                }}
              />
            </TabList>
          </Box>
          <TabPanel value={0}>
            {selectedProduct.description === "" ? (
              <Box>Không có mô tả sản phẩm</Box>
            ) : (
              <Box>{selectedProduct.description}</Box>
            )}
          </TabPanel>
          <TabPanel value={1}>{selectedProduct.ratingcount}</TabPanel>
        </TabContext>
      </Box>
    </Box>
  );
};
export default ProductDetail;
