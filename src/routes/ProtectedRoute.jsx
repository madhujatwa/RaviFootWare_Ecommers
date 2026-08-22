import { ArrowRight, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

import ProductCard from "../components/product/ProductCard";

import useProductStore from "../store/productStore";
const ProductSection = () => {

  const {
    products,
    loading,
    error,
    fetchProducts,
  } = useProductStore();


  useEffect(() => {

    fetchProducts();

  }, [fetchProducts]);


  return (
    <section className="w-full bg-white py-10 sm:py-12">

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">

        {/* ================= HEADER ================= */}

        <div className="mb-7 flex items-end justify-between">

          <div>

            <p className="mb-1 text-xs font-semibold uppercase tracking-[2px] text-[#e85d04]">
              Our Collection
            </p>

            <h2 className="text-2xl font-extrabold text-[#171717] sm:text-3xl">
              Best Selling Products
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Discover footwear our customers love.
            </p>

          </div>


          <Link
            to="/products"
            className="hidden items-center gap-1 text-sm font-semibold text-[#e85d04] hover:text-[#171717] sm:flex"
          >
            View All

            <ArrowRight size={16} />

          </Link>

        </div>


        {/* ================= LOADING ================= */}

        {loading && (

          <div className="flex min-h-[250px] items-center justify-center">

            <div className="flex items-center gap-2 text-[#e85d04]">

              <Loader2
                size={24}
                className="animate-spin"
              />

              <span className="text-sm font-medium">
                Loading products...
              </span>

            </div>

          </div>

        )}


        {/* ================= ERROR ================= */}

        {!loading && error && (

          <div className="rounded-md border border-red-200 bg-red-50 p-5 text-center">

            <p className="text-sm font-medium text-red-600">
              {error}
            </p>

            <button
              onClick={fetchProducts}
              className="mt-3 rounded-md bg-[#171717] px-5 py-2 text-xs font-semibold text-white hover:bg-[#e85d04]"
            >
              Try Again
            </button>

          </div>

        )}


        {/* ================= EMPTY ================= */}

        {!loading &&
          !error &&
          products.length === 0 && (

            <div className="rounded-md border border-gray-200 py-16 text-center">

              <p className="text-sm text-gray-500">
                No products available.
              </p>

            </div>

          )}


        {/* ================= PRODUCTS ================= */}

        {!loading &&
          !error &&
          products.length > 0 && (

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">

              {products.slice(0, 8).map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                />

              ))}

            </div>

          )}


        {/* ================= MOBILE ================= */}

        <div className="mt-6 text-center sm:hidden">

          <Link
            to="/products"
            className="text-sm font-semibold text-[#e85d04]"
          >
            View All Products →

          </Link>

        </div>

      </div>

    </section>
  );
};

export default ProductSection;