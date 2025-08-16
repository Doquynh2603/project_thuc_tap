import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import {
  performSearch,
  setFilter,
  setKeyword,
  setResult,
  setSort,
} from "../../store/slices/searchSlice";
import {
  Box,
  Container,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import ProductCard from "../../components/ProductCard/ProductCard";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import MenuIcon from "@mui/icons-material/Menu";

import AppsIcon from "@mui/icons-material/Apps";
const SearchResult = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  const { search } = useLocation();
  const { keywords, result, filter, sort } = useSelector(
    (state) => state.search
  );

  useEffect(() => {
    const params = new URLSearchParams(search);
    const query = params.get("query") || "";
    if (query && query !== keywords) {
      dispatch(setKeyword(query));
      const results = performSearch(
        products,
        query,
        { priceMin: 10000, priceMax: 1000000 },
        "",
        "asc"
      );
      dispatch(setResult(results));
      dispatch(setFilter({ priceMin: 10000, priceMax: 1000000 }));
      dispatch(setSort(""));
    }
  }, [dispatch, search]);

  const handleFilterPrice = (event) => {
    const { name, value } = event.target;
    const newFilter = { ...filter, [name]: value };
    dispatch(setFilter(newFilter));
    const results = performSearch(products, keywords, newFilter, sort);
    dispatch(setResult(results));
  };

  const handleSort = (event) => {
    const newSort = event.target.value;
    dispatch(setSort(newSort));
    const results = performSearch(products, keywords, filter, newSort);
    dispatch(setResult(results));
  };
  return (
    <Box sx={{ display: "flex", gap: 4, p: 3 }}>
      <Box>
        <Box
          sx={{
            display: "flex",
            flex: 1,
            gap: 2,
            flexDirection: "column",
            backgroundColor: "#f5f5f5",
            p: 2,
            width: 250,
          }}
        >
          <Typography variant="h6" gutterBottom>
            PRICES
          </Typography>
          <TextField
            label="giá tối thiểu"
            name="priceMin"
            value={filter.priceMin === 0 ? "" : filter.priceMin}
            type="number"
            onChange={handleFilterPrice}
            sx={{ width: 150 }}
          />
          <TextField
            label="giá tối đa"
            name="priceMax"
            value={filter.priceMax === 0 ? "" : filter.priceMax}
            type="number"
            onChange={handleFilterPrice}
            sx={{ width: 150 }}
          />
        </Box>
      </Box>
      <Box sx={{ display: "flex", flex: 3, flexDirection: "column", gap: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#f5f5f5",
            p: 2,
          }}
        >
          <Typography>{result.length} items</Typography>
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <Typography>Sort by</Typography>
            <FormControl sx={{ width: 150, height: 50 }}>
              <InputLabel>Sắp xếp</InputLabel>
              <Select value={sort} onChange={handleSort}>
                <MenuItem value="">Mặc định</MenuItem>
                <MenuItem value="priceAsc">Giá: Thấp đến cao</MenuItem>
                <MenuItem value="priceDesc">Giá: Cao đến thấp</MenuItem>
                <MenuItem value="nameAsc">Name: A-Z</MenuItem>
                <MenuItem value="priceDesc">Name: Z-A</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box>
            <IconButton>
              <AppsIcon />
            </IconButton>
            <IconButton>
              <MenuIcon />
            </IconButton>
          </Box>
        </Box>

        {result.length === 0 ? (
          <Typography>Không tìm thấy sản phẩm</Typography>
        ) : (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
            {result.map((product) => (
              <Box sx={{ width: 250, flex: "0 0 auto" }} key={product.id}>
                <ProductCard product={product} />
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default SearchResult;
