import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import ProductCard from "../product/ProductCard";

const demoProducts = [
  {
    id: 1,
    name: "Classic Casual Sneakers",
    brand: "FootWare",
    price: 2499,
    discountPrice: 1999,
    rating: 4.6,
    reviewCount: 128,
    image: null,
    inStock: true,
  },
  {
    id: 2,
    name: "Premium Men's Formal Shoes",
    brand: "FootWare",
    price: 2999,
    discountPrice: 2399,
    rating: 4.5,
    reviewCount: 96,
    image: null,
    inStock: true,
  },
  {
    id: 3,
    name: "Women's Fashion Sneakers",
    brand: "FootWare",
    price: 2299,
    discountPrice: 1799,
    rating: 4.7,
    reviewCount: 154,
    image: null,
    inStock: true,
  },
  {
    id: 4,
    name: "Comfort Kids Running Shoes",
    brand: "FootWare",
    price: 1599,
    discountPrice: 1299,
    rating: 4.4,
    reviewCount: 73,
    image: null,
    inStock: true,
  },
];

const ProductSection = () => {
  return (
    <section className="w-full bg-white py-10 sm:py-12">

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">

        {/* Header */}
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

        {/* Products */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">

          {demoProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

        {/* Mobile View All */}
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