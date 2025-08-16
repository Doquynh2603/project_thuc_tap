import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
// import Search from "../components/Search/Search";
import {
  Button,
  ButtonGroup,
  Fade,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
// import useCart from "../hooks/useCart";
import { Link, useNavigate } from "react-router-dom";
import { Badge, IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Divider from "@mui/material/Divider";
import { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import InputBase from "@mui/material/InputBase";
import { alpha, styled } from "@mui/material/styles";
import { useDispatch, useSelector } from "react-redux";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import LoginIcon from "@mui/icons-material/Login";
import {
  performSearch,
  setFilter,
  setKeyword,
  setResult,
  setSort,
} from "../../store/slices/searchSlice";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import { logout } from "../../store/slices/authSlice";
const SearchWrapper = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));
const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { totalItem } = useSelector((state) => state.cart);
  const products = useSelector((state) => state.products.products);
  const user = useSelector((state) => state.auth.user);
  const userId = user?.uid;

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/");
    console.log("logout thành công");
  };
  const [input, setInput] = useState("");
  const handleSearch = () => {
    console.log("Form submitted");
    if (input.trim()) {
      dispatch(setKeyword(input));
      const results = performSearch(
        products,
        input,
        { priceMin: 10000, priceMax: 1000000 },
        ""
      );
      dispatch(setResult(results));
      dispatch(setFilter({ priceMin: 10000, priceMax: 1000000 }));
      dispatch(setSort(""));
      navigate(`/search?query=${encodeURIComponent(input)}`);
      setInput("");
    }
  };
  const handleHomeClick = () => {
    navigate("/");
  };
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography
              variant="h6"
              noWrap
              component="div"
              sx={{ display: { xs: "none", sm: "block" } }}
            >
              E-commerce
            </Typography>
            {/* <Search /> */}
            <Box>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  console.log("Form onSubmit triggered");
                  handleSearch();
                }}
              >
                <SearchWrapper
                  sx={{ display: "flex", justifyContent: "space-between" }}
                >
                  <SearchIconWrapper>
                    <SearchIcon />
                  </SearchIconWrapper>
                  <StyledInputBase
                    placeholder="Search…"
                    inputProps={{ "aria-label": "search" }}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      console.log("Key pressed:", e.key);
                      if (e.key === "Enter") handleSearch();
                    }}
                  />
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    onClick={() => {
                      console.log("Search button clicked");
                      handleSearch();
                    }}
                  >
                    Search
                  </Button>
                </SearchWrapper>
              </form>
            </Box>
          </Box>

          <Box sx={{ flexGrow: 1 }} />
          {userId && (
            <Box sx={{ display: "flex", alignItems: "center", mr: 2 }}>
              <IconButton
                aria-controls={open ? "fade-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open ? "true" : undefined}
                component={Link}
                to={`/${userId}/profile`}
              >
                <PersonOutlineOutlinedIcon
                  sx={{ fontSize: { xs: 24, sm: 28 } }}
                />
              </IconButton>
              <Button
                variant="contained"
                startIcon={<LogoutOutlinedIcon fontSize="small" />}
                sx={{
                  ml: 2,
                  textTransform: "none", // chữ không in hoa
                  borderRadius: "20px", // bo tròn mềm
                  px: 2, // padding ngang
                  py: 0.8, // padding dọc
                  fontWeight: 500,
                  backgroundColor: "#33A0FF",
                }}
                onClick={() => handleLogout()}
              >
                Logout
              </Button>
            </Box>
          )}

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Link
              to={"/cart"}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <IconButton>
                <Badge badgeContent={totalItem} color="error">
                  <ShoppingCartIcon sx={{ fontSize: { xs: 24, sm: 28 } }} />
                </Badge>
              </IconButton>
            </Link>
            {!userId && (
              <Button
                component={Link}
                to="/login"
                variant="contained"
                startIcon={<LoginIcon fontSize="small" />}
                sx={{
                  ml: 2,
                  textTransform: "none", // chữ không in hoa
                  borderRadius: "20px", // bo tròn mềm
                  px: 2, // padding ngang
                  py: 0.8, // padding dọc
                  fontWeight: 500,
                  backgroundColor: "#33A0FF",
                }}
              >
                Sign in
              </Button>
            )}
          </Box>
        </Toolbar>
        <Divider />
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            padding: 1,
            px: 2,
            pb: 1,
          }}
        >
          <ButtonGroup>
            <Link
              to="/"
              style={{ textDecoration: "none", color: "inherit" }}
              onClick={handleHomeClick}
            >
              <Button variant="text" color="inherit">
                Home
              </Button>
            </Link>
          </ButtonGroup>
        </Box>
      </AppBar>
    </Box>
  );
};
export default Navbar;
