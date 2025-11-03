import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '../../interfaces/CartItem';
import type { Product } from '../../interfaces/Product';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const findIndex = (items: CartItem[], id: string) => items.findIndex((i) => i.id === id);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const idx = findIndex(state.items, product.id);
      if (idx >= 0) {
        state.items[idx].qty += 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    increment: (state, action: PayloadAction<string>) => {
      const idx = findIndex(state.items, action.payload);
      if (idx >= 0) state.items[idx].qty += 1;
    },
    decrement: (state, action: PayloadAction<string>) => {
      const idx = findIndex(state.items, action.payload);
      if (idx >= 0) {
        const item = state.items[idx];
        item.qty -= 1;
        if (item.qty <= 0) state.items.splice(idx, 1);
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, increment, decrement, clearCart } = cartSlice.actions;

export const selectCartCount = (state: { cart: CartState }) => state.cart.items.reduce((acc, it) => acc + it.qty, 0);
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((acc, it) => acc + it.qty * it.price, 0);
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;

export default cartSlice.reducer;
