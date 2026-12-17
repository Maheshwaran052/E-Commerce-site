
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";

function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">

      {/* Hero Banner */}
      <section className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-blue-50 p-8 md:flex-row md:p-14">

        <div className="max-w-xl">
          <p className="mb-3 font-semibold uppercase tracking-wider text-blue-700">
            Welcome to ShopEase
          </p>

          <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Everything you need, all in one place.
          </h1>

          <p className="mt-4 text-gray-600">
            Explore our collection of products and find what you're looking for.
            Simple shopping, made easy.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-orange-400 px-6 py-3 font-semibold text-slate-900 transition hover:bg-orange-500"
          >
            Shop Now
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="flex h-48 w-48 shrink-0 items-center justify-center rounded-full bg-blue-100 md:h-64 md:w-64">
          <ShoppingBag size={100} className="text-blue-700" />
        </div>
      </section>

      {/* Featured Section */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">
            Explore our store
          </h2>

          <Link
            to="/products"
            className="flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline"
          >
            View all products <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Browse Products",
              description: "Explore the complete product collection.",
              link: "/products",
            },
            {
              title: "Shop by Category",
              description: "Find products based on their categories.",
              link: "/categories",
            },
            {
              title: "Your Orders",
              description: "View your previous orders.",
              link: "/orders",
            },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.link}
              className="rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
