import { Heart, ShoppingBag, Star } from "lucide-react";

const ProductInfo = ({
  product,
  selectedVariant,
  quantity,
  setQuantity,
  onAddToCart,
}) => {
  if (!product) {
    return null;
  }

  const {
    name,
    brand,
    description,
    price,
    discountPrice,
    rating = 4.5,
    reviewCount = 0,
  } = product;

  const currentPrice =
    selectedVariant?.price ??
    discountPrice ??
    price ??
    0;

  const stock =
    selectedVariant?.stockQuantity ??
    selectedVariant?.stock ??
    0;

  const isAvailable = stock > 0;

  return (
    <div className="flex flex-col">

      {/* Brand */}

      {brand && (
        <p className="text-xs font-bold uppercase tracking-[2px] text-[#e85d04]">
          {brand}
        </p>
      )}


      {/* Name */}

      <h1 className="mt-2 text-2xl font-extrabold text-[#171717] sm:text-3xl">
        {name}
      </h1>


      {/* Rating */}

      <div className="mt-4 flex items-center gap-3">

        <div className="flex items-center gap-1 rounded bg-green-600 px-2 py-1 text-white">

          <span className="text-xs font-semibold">
            {Number(rating).toFixed(1)}
          </span>

          <Star
            size={12}
            fill="currentColor"
          />

        </div>

        <span className="text-xs text-gray-500">
          {reviewCount} Reviews
        </span>

      </div>


      {/* Price */}

      <div className="mt-6 flex items-center gap-3">

        <span className="text-3xl font-extrabold text-[#171717]">
          ₹{Number(currentPrice).toLocaleString("en-IN")}
        </span>

        {discountPrice &&
          price &&
          discountPrice < price && (
            <span className="text-sm text-gray-400 line-through">
              ₹{Number(price).toLocaleString("en-IN")}
            </span>
          )}

      </div>


      {/* Description */}

      {description && (
        <div className="mt-6 border-t border-gray-200 pt-5">

          <h2 className="text-sm font-bold text-gray-900">
            Description
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            {description}
          </p>

        </div>
      )}


      {/* Selected Variant */}

      {selectedVariant && (
        <div className="mt-5 rounded-md bg-[#fafafa] p-4">

          <div className="grid grid-cols-2 gap-3 text-xs">

            {selectedVariant.sku && (
              <div>
                <span className="text-gray-400">
                  SKU
                </span>

                <p className="mt-1 font-semibold text-gray-800">
                  {selectedVariant.sku}
                </p>
              </div>
            )}

            {selectedVariant.size && (
              <div>
                <span className="text-gray-400">
                  Size
                </span>

                <p className="mt-1 font-semibold text-gray-800">
                  {selectedVariant.size}
                </p>
              </div>
            )}

          </div>

        </div>
      )}


      {/* Stock */}

      <div className="mt-5">

        <p
          className={`text-sm font-semibold ${
            isAvailable
              ? "text-green-600"
              : "text-red-500"
          }`}
        >
          {isAvailable
            ? `${stock} items available`
            : "Out of Stock"}
        </p>

      </div>


      {/* Quantity */}

      <div className="mt-5">

        <p className="mb-2 text-sm font-semibold text-gray-800">
          Quantity
        </p>

        <div className="flex h-10 w-fit items-center overflow-hidden rounded-md border border-gray-300">

          <button
            type="button"
            onClick={() =>
              setQuantity(
                Math.max(1, quantity - 1)
              )
            }
            className="h-full w-10 text-lg hover:bg-gray-100"
          >
            −
          </button>

          <span className="flex h-full w-12 items-center justify-center border-x border-gray-300 text-sm font-semibold">
            {quantity}
          </span>

          <button
            type="button"
            onClick={() =>
              setQuantity(
                Math.min(
                  stock || 99,
                  quantity + 1
                )
              )
            }
            className="h-full w-10 text-lg hover:bg-gray-100"
          >
            +
          </button>

        </div>

      </div>


      {/* Actions */}

      <div className="mt-7 grid grid-cols-[1fr_50px] gap-3">

        <button
          type="button"
          disabled={!isAvailable || !selectedVariant}
          onClick={onAddToCart}
          className="flex items-center justify-center gap-2 rounded-md bg-[#171717] py-3.5 text-sm font-bold text-white transition hover:bg-[#e85d04] disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          <ShoppingBag size={18} />

          Add To Cart
        </button>


        <button
          type="button"
          aria-label="Add to wishlist"
          className="flex items-center justify-center rounded-md border border-gray-300 text-gray-600 transition hover:border-[#e85d04] hover:text-[#e85d04]"
        >
          <Heart size={19} />
        </button>

      </div>

    </div>
  );
};

export default ProductInfo;