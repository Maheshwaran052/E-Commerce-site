import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Search, User, Package, Menu } from "lucide-react";
import { useCart } from "../context/CartContext";
function Navbar() {
  const { cart } = useCart();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition ${
      isActive
        ? "bg-blue-700 text-white"
        : "text-gray-200 hover:bg-blue-700 hover:text-white"
    }`;

  return (
    <>
      {/* Main Navbar */}
      <header className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <Link to="/" className="shrink-0 text-2xl font-bold tracking-tight">
            Shop<span className="text-orange-400">Ease</span>
          </Link>

          {/* Search */}
          <div className="flex flex-1 overflow-hidden rounded-lg bg-white">
            <input
              type="text"
              placeholder="Search products..."
              className="min-w-0 flex-1 px-4 py-2 text-sm text-gray-800 outline-none"
            />
            <button className="bg-orange-400 px-4 text-slate-900 hover:bg-orange-500">
              <Search size={20} />
            </button>
          </div>

          {/* Account */}
          <Link
            to="/profile"
            className="hidden items-center gap-2 text-sm hover:text-orange-400 sm:flex"
          >
            <User size={20} />
            <span>Account</span>
          </Link>

          {/* Orders */}
          <Link
            to="/orders"
            className="hidden items-center gap-2 text-sm hover:text-orange-400 sm:flex"
          >
            <Package size={20} />
            <span>Orders</span>
          </Link>

          {/* Cart */}

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 hover:text-orange-400"
          >
            <span className="relative">
              <ShoppingCart size={24} />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-400 px-1 text-xs font-bold text-slate-900">
                  {cartCount}
                </span>
              )}
            </span>

            <span className="hidden text-sm sm:inline">Cart</span>
          </Link>
        </div>
      </header>

      {/* Secondary Navigation */}
      <nav className="bg-slate-800 text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2">
          <Menu size={18} />
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            All Products
          </NavLink>
          <NavLink to="/categories" className={navLinkClass}>
            Categories
          </NavLink>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
