import { ShoppingCart, Package } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product, categoryName }) {
  const { addToCart } = useCart();
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {/* Product image placeholder */}
      <div className="flex h-48 items-center justify-center bg-gray-100">
        <Package size={64} className="text-gray-400" />
      </div>

      <div className="space-y-3 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-blue-600">
          {categoryName}
        </p>

        <h2 className="line-clamp-2 min-h-12 text-lg font-semibold text-gray-900">
          {product.name}
        </h2>

        <p className="text-2xl font-bold text-gray-900">
          ₹{Number(product.price).toLocaleString("en-IN")}
        </p>

        <p
          className={`text-sm ${
            product.stock > 0 ? "text-green-600" : "text-red-600"
          }`}
        >
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </p>

        <button
          onClick={() => addToCart(product)}
          disabled={product.stock <= 0 || !product.isActive}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-yellow-400 px-4 py-2.5 font-semibold text-gray-900 transition hover:bg-yellow-500 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
