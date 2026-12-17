
import { useEffect, useState } from "react";
import { getAllProducts } from "../api/productApi";
import { getAllCategories } from "../api/categoryApi";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productData, categoryData] = await Promise.all([
          getAllProducts(),
          getAllCategories(),
        ]);

        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getCategoryName = (categoryId) => {
    const category = categories.find(
      (category) => category.categoryId === categoryId
    );

    return category?.name || "Uncategorized";
  };

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-lg text-gray-500">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-16 text-center">
        <p className="mb-4 text-red-600">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          All Products
        </h1>
        <p className="mt-2 text-gray-500">
          Explore our collection of products.
        </p>
      </div>

      {products.length === 0 ? (
        <p className="py-16 text-center text-gray-500">
          No products available right now.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.productId}
              product={product}
              categoryName={getCategoryName(product.categoryId)}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Products;
