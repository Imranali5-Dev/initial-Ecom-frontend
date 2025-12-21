import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cart } = useCart(); // ✅ inside component

  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: "10px" }}>
        Home
      </Link>

      <Link to="/cart">
        Cart ({cart.length})
      </Link>
    </nav>
  );
}

export default Navbar;
