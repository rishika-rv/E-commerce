import { useSelector, useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart, clearCart ,setTotal } from "../features/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = items.reduce((acc, i) => acc + i.price * i.quantity, 0).toFixed(2);

  return (
   <div className="cart-container">
      <h2>Cart</h2>
      {items.length === 0 ? <p>No items in cart</p> :
        items.map(i => (
          <div key={i.id}>
            <p>{i.title}</p>
            <p>₹{i.price}</p>
            <p>Qty: {i.quantity}</p>
            <button onClick={() => dispatch(increaseQty(i.id))}>+</button>
            <button onClick={() => dispatch(decreaseQty(i.id))}>-</button>
            <button onClick={() => dispatch(removeFromCart(i.id))}>Remove</button>
          </div>
        ))
      }
      <h3>Total: ₹{total}</h3>
      {items.length > 0 && (
        <button onClick={() => { 
            dispatch(setTotal(total));
            dispatch(clearCart())
             
            navigate("/order-confirmation" ) }}> Make Payment </button>
      )}
    </div>
  );
}