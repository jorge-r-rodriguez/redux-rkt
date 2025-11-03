import { useDispatch, useSelector } from 'react-redux';
import { selectCartItems, selectCartTotal, clearCart } from '../redux/cart/cartSlice';
import type { RootState } from '../redux/store';
import CartItem from './CartItem';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s: RootState) => selectCartItems(s));
  const total = useSelector((s: RootState) => selectCartTotal(s));
  return (
    <div className="card">
      <h3>Carrito</h3>
      <div className="cart-list">
        {items.length === 0 && <div className="muted">No hay productos en el carrito.</div>}
        {items.map((it) => (
          <CartItem key={it.id} item={it} />
        ))}
      </div>
      <div className="totals">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
      <div className="space" />
      <button className="btn btn-danger" disabled={!items.length} onClick={() => dispatch(clearCart())}>
        Vaciar carrito
      </button>
    </div>
  );
}
