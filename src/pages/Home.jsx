import { Link } from "react-router-dom";
import { products } from "../data/products";

function Home() {
  return (
    <div className="bg-gray-50">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Discover Products <br /> You’ll Love
            </h1>
            <p className="text-lg text-blue-100 mb-8">
              High-quality products. Simple checkout. Fast delivery.
            </p>
            <Link
              to="/"
              className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-xl shadow hover:scale-105 transition"
            >
              Shop Now
            </Link>
          </div>

          <div className="hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>
{/* TRUST SECTION */}
<section className="bg-white border-t border-b">
  <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
    <div>
      <p className="text-xl font-semibold">🚚 Free Delivery</p>
      <p className="text-gray-500 text-sm mt-1">
        On all orders above ₹499
      </p>
    </div>
    <div>
      <p className="text-xl font-semibold">🔒 Secure Payments</p>
      <p className="text-gray-500 text-sm mt-1">
        100% safe checkout
      </p>
    </div>
    <div>
      <p className="text-xl font-semibold">↩ Easy Returns</p>
      <p className="text-gray-500 text-sm mt-1">
        7-day hassle-free returns
      </p>
    </div>
  </div>
</section>

      {/* PRODUCTS SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition hover:-translate-y-1"
            >
              <img
                src={p.image || "https://via.placeholder.com/400"}
                className="h-56 w-full object-cover rounded-t-2xl"
              />

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800">
                  {p.name}
                </h3>

                <p className="text-green-600 font-bold text-xl mt-2">
                  ₹{p.price}
                </p>

                <Link
                  to={`/product/${p.id}`}
                  className="block mt-4 text-center bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
                >
                  View Product
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;
