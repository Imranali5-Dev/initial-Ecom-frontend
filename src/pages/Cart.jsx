import { useCart } from "../context/CartContext";
import { useState } from "react";

function Checkout() {
  const { cart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (orderPlaced) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold text-green-600 mb-4">
          ✅ Order Placed Successfully!
        </h1>
        <p className="text-lg text-gray-600">
          Thank you for shopping with us.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* ADDRESS FORM */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Shipping Details</h2>

          <input
            placeholder="Full Name"
            className="w-full border p-3 rounded mb-4"
          />
          <input
            placeholder="Address"
            className="w-full border p-3 rounded mb-4"
          />
          <input
            placeholder="City"
            className="w-full border p-3 rounded mb-4"
          />
          <input
            placeholder="Pincode"
            className="w-full border p-3 rounded mb-4"
          />
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          {cart.map(item => (
            <div
              key={item.id}
              className="flex justify-between mb-2 text-gray-700"
            >
              <span>{item.name} × {item.qty}</span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between text-lg font-bold mb-6">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button
            onClick={() => setOrderPlaced(true)}
            className="w-full bg-green-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-green-700 transition"
          >
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
}

export default Checkout;
