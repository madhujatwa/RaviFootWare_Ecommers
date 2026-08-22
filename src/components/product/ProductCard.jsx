import { Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";

import ProductImage from "./ProductImage";

const ProductCard = ({ product }) => {
  const {
    id,
    name,
    brand,
    price,
    discountPrice,
    rating = 4.5,
    reviewCount = 0,
    inStock = true,
  } = product;

  const displayPrice = discountPrice ?? price;

  return (
    <article className="group relative overflow-hidden rounded-md border border-gray-200 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      {/* ================= WISHLIST ================= */}

      <button
        type="button"
        aria-label={`Add ${name} to wishlist`}
        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-500 shadow-sm transition hover:bg-[#e85d04] hover:text-white"
      >
        <Heart size={16} />
      </button>


      {/* ================= PRODUCT IMAGE ================= */}

      <Link
        to={`/products/${id}`}
        className="block overflow-hidden bg-[#f7f7f7]"
      >
        <div className="h-[220px]">

          <ProductImage
            productId={id}
            alt={name}
            className="h-full w-full p-5 transition duration-300 group-hover:scale-105"
          />

        </div>
      </Link>


      {/* ================= PRODUCT DETAILS ================= */}

      <div className="p-4">

        {/* Brand */}

        {brand && (
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#e85d04]">
            {brand}
          </p>
        )}


        {/* Product Name */}

        <Link to={`/products/${id}`}>
          <h3 className="mt-1 line-clamp-2 min-h-[40px] text-sm font-semibold text-[#171717] transition hover:text-[#e85d04]">
            {name}
          </h3>
        </Link>


        {/* Rating */}

        <div className="mt-2 flex items-center gap-2">

          <div className="flex items-center gap-0.5 rounded bg-green-600 px-1.5 py-0.5 text-white">

            <span className="text-[10px] font-semibold">
              {Number(rating).toFixed(1)}
            </span>

            <Star
              size={10}
              fill="currentColor"
            />

          </div>

          <span className="text-[10px] text-gray-500">
            ({reviewCount})
          </span>

        </div>


        {/* Price */}

        <div className="mt-3 flex items-center gap-2">

          <span className="text-lg font-bold text-[#171717]">
            ₹{Number(displayPrice ?? 0).toLocaleString("en-IN")}
          </span>

          {discountPrice &&
            price &&
            discountPrice < price && (

              <span className="text-xs text-gray-400 line-through">
                ₹{Number(price).toLocaleString("en-IN")}
              </span>

          )}

        </div>


        {/* Stock */}

        <p
          className={`mt-1 text-[10px] font-medium ${
            inStock
              ? "text-green-600"
              : "text-red-500"
          }`}
        >
          {inStock
            ? "In Stock"
            : "Out of Stock"}
        </p>


        {/* Add To Cart */}

        <button
          type="button"
          disabled={!inStock}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-[#171717] py-2.5 text-xs font-semibold text-white transition hover:bg-[#e85d04] disabled:cursor-not-allowed disabled:bg-gray-300"
        >

          <ShoppingBag size={15} />

          {inStock
            ? "Add to Cart"
            : "Out of Stock"}

        </button>

      </div>

    </article>
  );
};

export default ProductCard;