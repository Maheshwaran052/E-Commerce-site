import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllUsers } from "../api/userApi";
import { createOrder } from "../api/orderApi";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

function Checkout() {
  const navigate = useNavigate();

  const { cart, clearCart } = useCart();
  const { currentUser, setCurrentUser } = useUser();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [orderError, setOrderError] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  // Fetch customers
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getAllUsers();
        setUsers(data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
        setError("Unable to load customers.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Selected customer
  const selectedUserId = currentUser?.userId || "";

  const handleUserChange = (e) => {
    const userId = Number(e.target.value);

    const user = users.find((user) => user.userId === userId);

    setCurrentUser(user || null);
  };

  // Order calculations
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryCharge = subtotal >= 5000 ? 0 : 100;

  const total = subtotal + deliveryCharge;

  // Place order
  const handlePlaceOrder = async () => {
    if (!currentUser || cart.length === 0) {
      return;
    }

    setPlacingOrder(true);
    setOrderError("");

    const orderData = {
      userId: currentUser.userId,
      status: "Pending",
      orderItems: cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    };

    try {
      const response = await createOrder(orderData);

      console.log("Order created:", response);

      clearCart();

      navigate("/orders");
    } catch (error) {
      console.error("Order creation failed:", error);

      setOrderError(
        error.response?.data?.message ||
          "Unable to place your order. Please try again.",
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  // Loading state
  if (loading) {
    return <div className="p-10 text-center">Loading checkout...</div>;
  }

  // Customer fetching error
  if (error) {
    return <div className="p-10 text-center text-red-600">{error}</div>;
  }

  // Empty cart
  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          Your cart is empty
        </h1>

        <p className="mb-6 text-gray-500">
          Add some products before proceeding to checkout.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="rounded-lg bg-orange-400 px-6 py-3 font-semibold text-slate-900 hover:bg-orange-500"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Checkout</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Checkout Details */}
        <div className="space-y-6 lg:col-span-2">
          {/* Customer Information */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">Customer Information</h2>

            <label
              htmlFor="customer"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Select Customer
            </label>

            <select
              id="customer"
              value={selectedUserId}
              onChange={handleUserChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-400"
            >
              <option value="">Choose a customer</option>

              {users.map((user) => (
                <option key={user.userId} value={user.userId}>
                  {user.firstName} {user.lastName} ({user.email})
                </option>
              ))}
            </select>

            {currentUser && (
              <div className="mt-5 rounded-lg bg-gray-50 p-4">
                <p className="font-semibold text-gray-900">
                  {currentUser.firstName} {currentUser.lastName}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  {currentUser.email}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  {currentUser.phoneNumber}
                </p>
              </div>
            )}
          </div>

          {/* Order Items */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">Order Items</h2>

            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>

                    <p className="text-sm text-gray-500">
                      ₹{item.price.toLocaleString("en-IN")} × {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold text-gray-900">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">Order Summary</h2>

          <div className="space-y-4">
            <div className="flex justify-between text-gray-600">
              <span>Items</span>
              <span>{cartCount}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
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

            {deliveryCharge === 0 && (
              <p className="text-sm text-green-600">
                You've unlocked free delivery!
              </p>
            )}

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>

          {orderError && (
            <p className="mt-4 text-sm text-red-600">{orderError}</p>
          )}

          <button
            onClick={handlePlaceOrder}
            disabled={!currentUser || placingOrder}
            className="mt-6 w-full rounded-lg bg-orange-400 px-4 py-3 font-semibold text-slate-900 transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
          >
            {placingOrder ? "Placing Order..." : "Place Order"}
          </button>

          {!currentUser && (
            <p className="mt-3 text-center text-sm text-gray-500">
              Please select a customer to continue.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Checkout;
