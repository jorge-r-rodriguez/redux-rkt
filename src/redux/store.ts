import { configureStore } from '@reduxjs/toolkit';
import { loadCart, saveCart, throttle } from '../helpers/storage';
import cartReducer from './cart/cartSlice';
import { productsSlice } from './products/productsSlice';
import { apiSlice } from './apiSlice';

// Valores por defecto globales
const DEFAULTS = {
  cart: { items: [] as any[] },
  // products: usa su propio initialState en el slice
};

function buildPreloadedState() {
  const persistedCart = loadCart();
  return {
    ...DEFAULTS,
    cart: { items: Array.isArray(persistedCart) && persistedCart.length ? persistedCart : DEFAULTS.cart.items },
  };
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [productsSlice.reducerPath]: productsSlice.reducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
  preloadedState: buildPreloadedState(),
});

// Persistencia en el carrito (throttle para evitar escrituras excesivas)
store.subscribe(
  throttle(() => {
    const { items } = store.getState().cart as { items: any[] };
    saveCart(items);
  }, 500)
);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Valores por defecto store: centralizados en DEFAULTS y combinados con persistencia
