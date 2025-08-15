import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import productSlice from './slices/productSlice';
import orderSlice from './slices/orderSlice';
import messageSlice from './slices/messageSlice';
import cartSlice from './slices/cartSlice';
import groupOrderSlice from './slices/groupOrderSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    products: productSlice,
    orders: orderSlice,
    messages: messageSlice,
    cart: cartSlice,
    groupOrders: groupOrderSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;