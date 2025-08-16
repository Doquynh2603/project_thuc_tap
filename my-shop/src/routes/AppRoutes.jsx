import { Routes, Route, useLocation } from "react-router-dom";
import Home from "../pages/Home/Home";
import ProductDetail from "../pages/ProductDetail/ProductDetail";
import Cart from "../pages/Cart/Cart";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Navbar from "../components/Navbar/Navbar";
import SearchResult from "../pages/Search/SearchResult";
import MyOrders from "../components/MyOrders/MyOrders";
import MyProfile from "../pages/MyProfile/MyProfile";
import CheckOut from "../pages/CheckOut/Checkout";
import CartSuccessAlert from "../components/CartSuccessAlert";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { clearUser, setUser } from "../store/slices/authSlice";
import { fetchCart } from "../store/slices/cartSlice";
import { auth } from "../services/firebase";
import { Box } from "@mui/material";
export default function AppRoutes() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const location = useLocation();
  console.log("path name hiện tại", location);
  const hideNavbar = ["/login", "/register"];
  const showNavbar = !hideNavbar.includes(location.pathname);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        dispatch(setUser({ uid: firebaseUser.uid, email: firebaseUser.email }));
      } else {
        dispatch(clearUser());
      }
    });
    return () => unsubscribe();
  }, [dispatch]);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchCart(user.uid));
    }
  }, [dispatch, user?.uid]);

  return (
    <Box sx={{ flexGrow: 1 }}>
      {showNavbar && <Navbar />}
      <CartSuccessAlert />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<SearchResult />} />
        <Route path="/:userId/profile" element={<MyProfile />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Box>
  );
}
