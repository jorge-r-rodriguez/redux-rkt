import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const tokenName = 'test_token';
export const apiSlice = createApi({
  reducerPath: 'api', //Nombre UNICO para el reducer de este SLICE
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://api.exemple.com',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem(tokenName) ? JSON.parse(localStorage.getItem(tokenName) || '') : null;
      if (token) headers.set('authorization', `Bearer ${token}`);
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['products', 'departments'],
  endpoints: () => ({}),
});
