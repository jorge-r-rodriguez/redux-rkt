import { useDispatch } from 'react-redux';
import { increment, decrement, removeItem } from '../redux/cart/cartSlice';
import type { CartItem as TCartItem } from '../interfaces/CartItem';

export default function CartItem({ item }: { item: TCartItem }) {
  const dispatch = useDispatch();
  return (
    <div className="panel" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <img className="product-thumb" src={item.image} alt={item.title} />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <strong>{item.title}</strong>
          <span>${(item.price * item.qty).toFixed(2)}</span>
        </div>
        <div className="muted">Precio: ${item.price.toFixed(2)}</div>
        <div className="stack" style={{ marginTop: 6 }}>
          <button className="btn btn-ghost" onClick={() => dispatch(decrement(item.id))}>
            -
          </button>
          <span>x{item.qty}</span>
          <button className="btn btn-ghost" onClick={() => dispatch(increment(item.id))}>
            +
          </button>
          <div style={{ flex: 1 }} />
          <button className="btn btn-danger" onClick={() => dispatch(removeItem(item.id))}>
            Quitar
          </button>
        </div>
      </div>
    </div>
  );
}
