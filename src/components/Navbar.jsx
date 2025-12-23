import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link
            to="/"
            className="text-2xl font-extrabold text-blue-600 tracking-tight"
          >
            MyStore
          </Link>

          {/* SEARCH BAR */}
          <div className="hidden md:flex flex-1 mx-10">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full rounded-full border border-gray-300 px-5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* NAV ACTIONS */}
          <div className="flex items-center gap-6">

            <Link
              to="/"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition"
            >
              Home
            </Link>

            <Link
              to="/cart"
              className="relative text-sm font-medium text-gray-700 hover:text-blue-600 transition"
            >
              Cart
              <span className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs font-bold rounded-full px-2 py-0.5">
                2
              </span>
            </Link>

            <button className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition">
              Login
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
