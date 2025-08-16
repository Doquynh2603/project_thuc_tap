import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../store/slices/productSlice";
import ProductCard from "../../components/ProductCard/ProductCard";
import { Box, Pagination, Tab } from "@mui/material";
import { TabContext, TabList, TabPanel } from "@mui/lab";

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const [cateFilter, setCateFilter] = useState("All");
  const [page, setPage] = useState(1);
  const productsPerPage = 10;
  useEffect(() => {
    console.log("fetchProducts được gọi");
    dispatch(fetchProducts());
    console.log("danh sách sản phẩm lấy được từ database", products);
  }, []);
  const categories = [...new Set(products.map((c) => c.category))];

  const filterCateProduct =
    cateFilter === "All"
      ? products
      : products.filter((product) => product.category === cateFilter);
  const startIndex = (page - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = filterCateProduct.slice(startIndex, endIndex);
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Lỗi: {error}</div>;

  return (
    <>
      <TabContext value={cateFilter}>
        <Box
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            mb: 3,
            mt: 1,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TabList
            // aria-label="lab API tabs example"
            onChange={(e, newValue) => {
              setCateFilter(newValue);
              setPage(1);
            }}
          >
            <Tab label="All" value="All" />
            {categories.map((c, index) => (
              <Tab label={c} key={index} value={c} />
            ))}
          </TabList>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 5,
            ml: 5,
            pb: 2,
            maxHeight: "60vh",
            overflowY: "auto",
          }}
        >
          {currentProducts.map((product) => (
            <Box sx={{ width: 250, flex: "0 0 auto" }} key={product.id}>
              <ProductCard product={product} />
            </Box>
          ))}
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Pagination
            count={Math.ceil(filterCateProduct.length / productsPerPage)}
            page={page}
            onChange={(e, value) => setPage(value)}
            color="primary"
          />
        </Box>
      </TabContext>
    </>
  );
};

export default Home;
