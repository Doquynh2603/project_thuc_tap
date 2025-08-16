import { createSlice } from "@reduxjs/toolkit";
import { removeVietnameseTones } from "../../untils/removeVietnamese";

const searchSlice = createSlice({
  name: "search",
  initialState: {
    keywords: "",
    result: [],
    filter: { priceMin: 10000, priceMax: 1000000 },
    sort: "",
  },
  reducers: {
    setKeyword: (state, action) => {
      state.keywords = action.payload;
    },
    setFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
    setSort: (state, action) => {
      state.sort = action.payload;
    },
    setResult: (state, action) => {
      state.result = action.payload;
    },
    clearSearch: (state) => {
      (state.keywords = ""),
        (state.result = []),
        (state.filter = { priceMin: 10000, priceMax: 1000000 }),
        (state.sort = "");
    },
  },
});

export const { setKeyword, setFilter, setSort, setResult, clearSearch } =
  searchSlice.actions;
export default searchSlice.reducer;

// hàm tìm kiếm, lọc, sort

export const performSearch = (products, keyword, filter, sort) => {
  let results = [...products];

  if (keyword.trim()) {
    results = results.filter((product) =>
      removeVietnameseTones(product.name.toLowerCase()).includes(
        removeVietnameseTones(keyword.toLowerCase())
      )
    );
  }

  if (filter.priceMin > 0) {
    results = results.filter((product) => product.price >= filter.priceMin);
  }
  if (filter.priceMax > 0) {
    results = results.filter((product) => product.price <= filter.priceMax);
  }

  if (sort === "price") {
    results = results.sort((a, b) => a.price - b.price);
  } else if (sort === "priceDesc") {
    results = results.sort((a, b) => b.price - a.price);
  } else if (sort === "nameAsc") {
    results = results.sort((a, b) =>
      a.name.toLowerCase().localeCompare(b.name.toLowerCase())
    );
  } else if (sort === "nameDesc") {
    results = results.sort((a, b) =>
      b.name.toLowerCase().localeCompare(a.name.toLowerCase())
    );
  }
  return results;
};
