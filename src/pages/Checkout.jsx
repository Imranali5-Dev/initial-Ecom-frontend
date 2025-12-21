import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    navigate("/");
    window.location.reload();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>

      <form onSubmit={handleSubmit}>
        <input required placeholder="Name" /><br /><br />
        <input required placeholder="Address" /><br /><br />
        <input required placeholder="Phone" /><br /><br />

        <button type="submit">
          Place Order (Cash on Delivery)
        </button>
      </form>
    </div>
  );
}

export default Checkout;
