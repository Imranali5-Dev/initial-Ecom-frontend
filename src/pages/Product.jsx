import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

function Product() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="p-10 text-center text-xl">
        Product not found
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-8 p-8">

        {/* IMAGE */}
        <div className="flex justify-center">
          <img
            src={product.image || "https://via.placeholder.com/400"}
            alt={product.name}
            className="rounded-xl max-h-96 object-cover"
          />
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {product.name}
          </h1>

          <p className="text-gray-600 mb-6">
            {product.description || "High-quality product with excellent features and durability."}
          </p>

          <div className="text-3xl font-bold text-green-600 mb-6">
            ₹{product.price}
          </div>

        

          <button
  onClick={() => {
    addToCart(product);
    alert("Added to cart 🛒");
  }}
  className="w-full md:w-auto bg-blue-600 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition"
>
  Add to Cart
</button>


          <p className="text-sm text-gray-500 mt-4">
            ✔ Free delivery | ✔ Easy returns
          </p>
        </div>

      </div>
    </div>
  );
}

export default Product;
