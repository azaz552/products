import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, increment, decrement } from "../features/cartSlice";

export default function Cart() {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  if (cart.length === 0) return <div className="empty">السلة فارغة</div>;

  return (
    <div className="cart-container">
      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} width={80} />
          <div className="item-info">
            <h4>{item.name}</h4>
            <p>{item.price} MAD</p>
            <div className="quantity">
              <button onClick={() => dispatch(decrement(item.id))}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(increment(item.id))}>+</button>
            </div>
            <button onClick={() => dispatch(removeFromCart(item.id))}>حذف</button>
          </div>
        </div>
      ))}
      <h3>
        المجموع: {cart.reduce((total, item) => total + item.price * item.quantity, 0)} MAD
      </h3>
    </div>
  );
}
