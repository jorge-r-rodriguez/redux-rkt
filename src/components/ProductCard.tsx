import { useDispatch } from 'react-redux';
import { addItem } from '../redux/cart/cartSlice';
import { Product } from '../interfaces/Product';

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useDispatch();
  return (
    <div className="card product-card">
      <img className="product-thumb" src={product.image} alt={product.title} />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <strong>{product.title}</strong>
          <span>${product.price.toFixed(2)}</span>
        </div>
        <div className="muted">{product.description}</div>
        <div className="space" />
        <button className="btn btn-primary" onClick={() => dispatch(addItem(product))}>
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}
