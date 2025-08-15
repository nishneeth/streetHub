import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  countInStock: number;
  category: string;
  image: string;
  user: {
    _id: string;
    name: string;
  };
  createdAt: string;
  updatedAt: string;
  groupOrderPrice?: number;
  groupOrderMinQuantity?: number;
}

interface ProductState {
  products: Product[];
  searchResults: Product[];
  isLoading: boolean;
  searchQuery: string;
  filters: {
    category: string;
    location: string;
    priceRange: [number, number];
  };
}

const initialState: ProductState = {
  products: [],
  searchResults: [],
  isLoading: false,
  searchQuery: '',
  filters: {
    category: '',
    location: '',
    priceRange: [0, 10000],
  },
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },
    addProduct: (state, action: PayloadAction<Product>) => {
      state.products.unshift(action.payload);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
    removeProduct: (state, action: PayloadAction<string>) => {
      state.products = state.products.filter(p => p.id !== action.payload);
    },
    setSearchResults: (state, action: PayloadAction<Product[]>) => {
      state.searchResults = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<ProductState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  setProducts,
  addProduct,
  updateProduct,
  removeProduct,
  setSearchResults,
  setSearchQuery,
  setFilters,
  setLoading,
} = productSlice.actions;
export default productSlice.reducer;