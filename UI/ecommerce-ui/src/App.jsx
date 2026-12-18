import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
function PlaceholderPage({ title }) {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-3 text-gray-600">We'll implement this section next.</p>
    </main>
  );
}

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route
          path="/categories"
          element={<PlaceholderPage title="Categories" />}
        />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/cart" element={<Cart title="Shopping Cart" />} />
        <Route path="/orders" element={<Orders title="My Orders" />} />
        <Route path="/profile" element={<Profile title="My Profile" />} />
        <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
