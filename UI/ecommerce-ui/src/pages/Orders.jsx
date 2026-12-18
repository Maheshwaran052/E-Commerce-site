import { useEffect, useState } from "react";
import { getAllOrders } from "../api/orderApi";
import { useUser } from "../context/UserContext";

function Orders() {
  const { currentUser } = useUser();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getAllOrders();
        setOrders(data);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
        setError("Unable to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <div className="p-10 text-center">Loading your orders...</div>;
  }

  if (error) {
    return <div className="p-10 text-center text-red-600">{error}</div>;
  }

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Select a customer first
        </h2>
        <p className="mt-2 text-gray-500">
          Please select a customer during checkout to view their orders.
        </p>
      </div>
    );
  }

  const myOrders = orders.filter(
    (order) => order.userId === currentUser.userId,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-gray-900">My Orders</h1>

      <p className="mb-8 text-gray-500">
        Orders placed by {currentUser.firstName} {currentUser.lastName}
      </p>

      {myOrders.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
          <h2 className="text-xl font-semibold text-gray-900">No orders yet</h2>

          <p className="mt-2 text-gray-500">
            You haven't placed any orders yet.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {myOrders.map((order) => (
            <div
              key={order.orderId}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4">
                <div>
                  <h2 className="font-semibold text-gray-900">
                    Order #{order.orderId}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {new Date(order.orderDate).toLocaleDateString("en-IN")}
                  </p>
                </div>

                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                  {order.status}
                </span>
              </div>

              {/* Order Items */}
              <div className="space-y-4 py-5">
                {order.orderItems.map((item) => (
                  <div
                    key={item.orderItemId}
                    className="flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-medium text-gray-900">
                        {item.productName}
                      </p>

                      <p className="text-sm text-gray-500">
                        ₹{item.unitPrice.toLocaleString("en-IN")} ×{" "}
                        {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold text-gray-900">
                      ₹{item.subTotal.toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div className="flex justify-between border-t border-gray-100 pt-4">
                <span className="font-medium text-gray-600">Total Amount</span>

                <span className="text-lg font-bold text-gray-900">
                  ₹{order.totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
