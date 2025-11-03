import { useSelector } from 'react-redux';
import { selectCartCount } from './redux/cart/cartSlice';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './styles/App.css';

export default function App() {
  const count = useSelector(selectCartCount);
  return (
    <div className="container">
      <header className="navbar">
        <div className="brand">Shop Demo</div>
        <div className="cart-badge">{count} productos</div>
      </header>
      <div className="grid">
        <section>
          <h2>Productos</h2>
          <ProductList />
        </section>
        <aside>
          <Cart />
        </aside>
      </div>
    </div>
  );
}
