import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cart = useSelector(state => state.cart);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">المتجر</Link>
      <div className="nav-links">
        <Link to="/">المنتجات</Link>
        <Link to="/cart">السلة ({totalItems})</Link>
      </div>
    </nav>
  );
}
