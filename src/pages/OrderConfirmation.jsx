
import { useSelector } from "react-redux";

export default function OrderConfirmation() {
  
   const deliveryDate = new Date();
  
   deliveryDate.setDate(deliveryDate.getDate() + 5);

    const total = useSelector(state => state.cart.total);

  return (
    <div className="order-confirmation">
      <h2>Order Confirmed 🎉</h2>
      <p>Your payment of ₹{total} is successful!</p>
      <p>Expected Delivery: {deliveryDate.toDateString()}</p>
    </div>
  );
}