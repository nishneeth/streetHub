import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { RootState } from '../store';

// Define the types for group order
interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

interface Participant {
  user: { _id: string; name: string; };
  quantity: number;
}

export interface GroupOrder {
  _id: string;
  product: Product;
  supplier: { _id: string; name: string; };
  organizer: { _id: string; name: string; };
  participants: Participant[];
  targetQuantity: number;
  currentQuantity: number;
  status: 'open' | 'successful' | 'failed' | 'completed';
  price: number;
  groupDiscountPrice: number;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
}

interface GroupOrderState {
  groupOrders: GroupOrder[];
  nearbyGroupOrders: GroupOrder[];
  selectedGroupOrder: GroupOrder | null;
  loading: boolean;
  error: string | null;
}

const initialState: GroupOrderState = {
  groupOrders: [],
  nearbyGroupOrders: [],
  selectedGroupOrder: null,
  loading: false,
  error: null,
};

// Async Thunks
export const createGroupOrder = createAsyncThunk(
  'groupOrders/create',
  async (orderData: { product: string; targetQuantity: number; expiresAt: string; groupDiscountPrice: number }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState() as RootState;
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
      };
      const { data } = await axios.post('/api/group-orders', orderData, config);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message || error.message);
    }
  }
);

export const getNearbyGroupOrders = createAsyncThunk(
  'groupOrders/getNearby',
  async ({ latitude, longitude, radius }: { latitude: number; longitude: number; radius: number }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState() as RootState;
      const config = {
        headers: {
          Authorization: `Bearer ${auth.token}`,
        },
        params: { latitude, longitude, radius },
      };
      const { data } = await axios.get('/api/group-orders/nearby', config);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message || error.message);
    }
  }
);

export const getMyGroupOrders = createAsyncThunk(
  'groupOrders/getMyOrders',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState() as RootState;
      const config = {
        headers: {
          Authorization: `Bearer ${auth.token}`,
        },
      };
      const { data } = await axios.get('/api/group-orders/my-orders', config);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message || error.message);
    }
  }
);

export const getGroupOrderById = createAsyncThunk(
  'groupOrders/getById',
  async (id: string, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`/api/group-orders/${id}`);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message || error.message);
    }
  }
);

export const joinGroupOrder = createAsyncThunk(
  'groupOrders/join',
  async ({ id, quantity }: { id: string; quantity: number }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState() as RootState;
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
      };
      const { data } = await axios.post(`/api/group-orders/${id}/join`, { quantity }, config);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message || error.message);
    }
  }
);

const groupOrderSlice = createSlice({
  name: 'groupOrders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create Group Order
      .addCase(createGroupOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createGroupOrder.fulfilled, (state, action: PayloadAction<GroupOrder>) => {
        state.loading = false;
        state.groupOrders.push(action.payload);
      })
      .addCase(createGroupOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get Nearby Group Orders
      .addCase(getNearbyGroupOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getNearbyGroupOrders.fulfilled, (state, action: PayloadAction<GroupOrder[]>) => {
        state.loading = false;
        state.nearbyGroupOrders = action.payload;
      })
      .addCase(getNearbyGroupOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get My Group Orders
      .addCase(getMyGroupOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyGroupOrders.fulfilled, (state, action: PayloadAction<GroupOrder[]>) => {
        state.loading = false;
        state.groupOrders = action.payload;
      })
      .addCase(getMyGroupOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get Group Order By ID
      .addCase(getGroupOrderById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getGroupOrderById.fulfilled, (state, action: PayloadAction<GroupOrder>) => {
        state.loading = false;
        state.selectedGroupOrder = action.payload;
      })
      .addCase(getGroupOrderById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Join Group Order
      .addCase(joinGroupOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(joinGroupOrder.fulfilled, (state, action: PayloadAction<GroupOrder>) => {
        state.loading = false;
        state.selectedGroupOrder = action.payload;
        const index = state.nearbyGroupOrders.findIndex(o => o._id === action.payload._id);
        if (index !== -1) {
          state.nearbyGroupOrders[index] = action.payload;
        }
      })
      .addCase(joinGroupOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default groupOrderSlice.reducer;
