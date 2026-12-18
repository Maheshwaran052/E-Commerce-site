import { ShoppingCart, Trash2, Plus, Minus, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const navigate = useNavigate();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryCharge = subtotal >= 5000 ? 0 : 100;
  const total = subtotal + deliveryCharge;

  if (cart.length === 0) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 text-center">
        <ShoppingCart size={64} className="mb-4 text-gray-400" />

        <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>

        <p className="mt-2 text-gray-500">
          Looks like you haven't added anything to your cart yet.
        </p>

        <Link
          to="/products"
          className="mt-6 rounded-lg bg-orange-400 px-6 py-3 font-semibold text-slate-900 hover:bg-orange-500"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">
        Shopping Cart ({cartCount} items)
      </h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <div
              key={item.productId}
              className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                <Package size={40} className="text-gray-400" />
              </div>

              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-900">
                  {item.name}
                </h2>

                <p className="mt-1 text-gray-600">
                  ₹{Number(item.price).toLocaleString("en-IN")}
                </p>

                <button
                  onClick={() => removeFromCart(item.productId)}
                  className="mt-2 flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                >
                  <Trash2 size={15} />
                  Remove
                </button>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => decreaseQuantity(item.productId)}
                  disabled={item.quantity <= 1}
                  className="rounded-md border p-2 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus size={16} />
                </button>

                <span className="min-w-6 text-center font-semibold">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQuantity(item.productId)}
                  disabled={item.quantity >= item.stock}
                  className="rounded-md border p-2 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Item Total */}
              <div className="text-lg font-bold text-gray-900 sm:w-32 sm:text-right">
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

          <div className="mt-6 space-y-4">
            <div className="flex justify-between text-gray-600">
              <span>Items ({cartCount})</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Delivery</span>
              <span>
                {deliveryCharge === 0
                  ? "Free"
                  : `₹${deliveryCharge.toLocaleString("en-IN")}`}
              </span>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {deliveryCharge > 0 && (
              <p className="text-sm text-gray-500">
                Add ₹{(5000 - subtotal).toLocaleString("en-IN")} more to get
                free delivery.
              </p>
            )}

            {deliveryCharge === 0 && (
              <p className="text-sm font-medium text-green-600">
                You've unlocked free delivery!
              </p>
            )}

            <button
              onClick={() => navigate("/checkout")}
              disabled={cart.length === 0}
              className="w-full rounded-lg bg-orange-400 px-4 py-3 font-semibold text-slate-900 transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={clearCart}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-700 hover:bg-gray-50"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Cart;
