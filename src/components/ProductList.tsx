import ProductCard from './ProductCard';
import React, { useState } from 'react';
import { useFetchGetProductsWithFnQuery } from '../redux/products/productsSlice';

const ProductList: React.FC = () => {
  const [filters, setFilters] = useState({ name: 'Jorge' });
  const { data, isFetching } = useFetchGetProductsWithFnQuery(filters);

  if (isFetching) return <div>Cargando</div>;
  return (
    <div className="list">
      <button
        className="btn btn-danger"
        onClick={() => setFilters({ name: `Filtro ${Math.floor(Math.random() * 1000)}` })}
      >
        Modificar filtro
      </button>
      {data && data.length > 0 ? data.map((p) => <ProductCard key={p.id} product={p} />) : <div>No hay resultados</div>}
    </div>
  );
};

export default ProductList;
