import { getProducts } from './productsAPI';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../../interfaces/Product';
import { apiSlice } from '../apiSlice';
import queryString from 'query-string';

const productsEndpoints = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    fetchGetProducts: builder.query<Product[], { name: string }>({
      keepUnusedDataFor: 0,
      query: (request) => `/products?${queryString.stringify(request)}`,
      async onQueryStarted(_arg, { queryFulfilled }) {
        await queryFulfilled.catch((error) => {
          //ErrorHandler(error);
          console.log(error);
        });
      },
      providesTags: (result) =>
        result
          ? [...result.map(({ id }) => ({ type: 'products' as const, id })), { type: 'products', id: 'LIST' }]
          : [{ type: 'products', id: 'LIST' }],
    }),
    fetchGetProductsWithFn: builder.query<Product[], { name: string }>({
      keepUnusedDataFor: 0,
      queryFn: async (request) => {
        return { data: await getProducts(request) };
      },
      async onQueryStarted(_arg, { queryFulfilled }) {
        await queryFulfilled.catch((error) => {
          //ErrorHandler(error);
          console.log(error);
        });
      },
      providesTags: (_result) => [{ type: 'products', id: 'LIST' }],
    }),
  }),
});

export const { useFetchGetProductsQuery, useFetchGetProductsWithFnQuery } = productsEndpoints;

const demo: Product[] = [
  {
    id: 'p1',
    title: 'Auriculares Bluetooth',
    price: 49.99,
    image: 'https://picsum.photos/seed/ear/160/160',
    description: 'Sonido HD, cancelación pasiva de ruido.',
  },
  {
    id: 'p2',
    title: 'Teclado Mecánico',
    price: 89.9,
    image: 'https://picsum.photos/seed/key/160/160',
    description: 'Switches rojos, retroiluminación RGB.',
  },
  {
    id: 'p3',
    title: 'Mouse Inalámbrico',
    price: 29.5,
    image: 'https://picsum.photos/seed/mouse/160/160',
    description: 'Sensor preciso, batería de larga duración.',
  },
  {
    id: 'p4',
    title: 'Monitor 27" 144Hz',
    price: 299,
    image: 'https://picsum.photos/seed/monitor/160/160',
    description: 'Panel IPS, colores vibrantes, 1ms.',
  },
  {
    id: 'p5',
    title: 'Silla Ergonómica',
    price: 199,
    image: 'https://picsum.photos/seed/chair/160/160',
    description: 'Ajustes multipunto, soporte lumbar.',
  },
];

interface ProductsState {
  items: Product[];
}

export const productsSlice = createSlice({
  name: 'products',
  initialState: { items: demo } as ProductsState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload ?? [];
    },
  },
});

export const { setProducts } = productsSlice.actions;
