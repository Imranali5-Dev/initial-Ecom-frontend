// function Cart() {
//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Cart</h2>
//       <p>Cart functionality coming next hour</p>
//     </div>
//   );
// }

// export default Cart;

import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart } = useCart();

  if (cart.length === 0) return <p>Cart is empty</p>;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cart.map(item => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <h4>{item.name}</h4>
          <p>Qty: {item.qty}</p>
          <p>₹{item.price * item.qty}</p>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
      <Link to="/checkout">Proceed to Checkout</Link>
    </div>
  );
}

export default Cart;
