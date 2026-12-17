import { useEffect, useState } from "react";

import {
  Package,
  Plus,
  Check,
  Loader2,
  Heart,
} from "lucide-react";

import WholesalerHeader from "../../components/wholesaler/WholesalerHeader";
import WholesalerSidebar from "../../components/wholesaler/WholesalerSidebar";

import wholesalerProductApi from "../../api/wholesalerProductApi";
import wishlistApi from "../../api/wishlistApi";
import WishlistButton from "../../components/wholesaler/WishlistButton";

import axiosClient from "../../api/axiosClient";

const WholesalerProducts = () => {

  // ==========================================
  // STATE
  // ==========================================

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [addingProductId, setAddingProductId] =
    useState(null);

  const [error, setError] = useState("");

  const [wishlistProductIds, setWishlistProductIds] =
    useState(new Set());

  const [wishlistLoading, setWishlistLoading] =
    useState(true);

  const wholesalerId =
    localStorage.getItem("userId");


  // ==========================================
  // FETCH AVAILABLE PRODUCTS
  // ==========================================

  const fetchProducts = async () => {

    try {

      setLoading(true);
      setError("");

      if (!wholesalerId) {

        setError(
          "Wholesaler ID not found. Please login again."
        );

        return;
      }

      const data =
        await wholesalerProductApi.getAvailableProducts(
          wholesalerId
        );

      setProducts(data || []);

    } catch (err) {

      console.error(
        "Error fetching products:",
        err
      );

      setError(
        err.response?.data?.message ||
        "Failed to load products."
      );

    } finally {

      setLoading(false);

    }
  };


  // ==========================================
  // FETCH WISHLIST
  // ==========================================

  const fetchWishlist = async () => {

    try {

      setWishlistLoading(true);

      if (!wholesalerId) {
        return;
      }

      const wishlist =
        await wishlistApi.getWishlist(
          wholesalerId
        );

     const wishlistIds = new Set(
    (wishlist || [])
        .map((item) => Number(item.product?.id))
        .filter((id) => Number.isFinite(id) && id > 0)
);

setWishlistProductIds(wishlistIds);
    } catch (err) {

      console.error(
        "Error fetching wishlist:",
        err
      );

    } finally {

      setWishlistLoading(false);

    }
  };


  // ==========================================
  // WISHLIST CHANGE
  // ==========================================

 const handleWishlistChange = (
    productId,
    isWishlisted
) => {

    const id = Number(productId);

    setWishlistProductIds((previousIds) => {

        const updatedIds = new Set(previousIds);

        if (isWishlisted) {
            updatedIds.add(id);
        } else {
            updatedIds.delete(id);
        }

        return updatedIds;
    });
};

  // ==========================================
  // ADD PRODUCT TO BULK CART
  // ==========================================

  const handleAddProduct = async (
    product
  ) => {

    try {

      console.log(
        "========== BULK ADD =========="
      );

      console.log(
        "FULL PRODUCT:",
        product
      );

      console.log(
        "PRODUCT ID:",
        product.productId
      );

      setAddingProductId(
        product.productId
      );

      setError("");


      // ==========================================
      // GET PRODUCT VARIANTS
      // ==========================================

      const response =
        await axiosClient.get(
          `/product-variants/product/${product.productId}`
        );

      console.log(
        "VARIANT API STATUS:",
        response.status
      );

      console.log(
        "VARIANT API RESPONSE:",
        response.data
      );

      const variants =
        response.data || [];


      // ==========================================
      // CHECK VARIANTS
      // ==========================================

      if (variants.length === 0) {

        setError(
          `No variants available for ${product.productName}.`
        );

        return;
      }


      // ==========================================
      // FIND FIRST AVAILABLE VARIANT
      // ==========================================

      const availableVariant =
        variants.find(
          (variant) =>
            Number(
              variant.stockQuantity || 0
            ) > 0
        );


      if (!availableVariant) {

        setError(
          `No stock available for ${product.productName}.`
        );

        return;
      }


      // ==========================================
      // GET STOCK
      // ==========================================

      const stock =
        Number(
          availableVariant.stockQuantity || 0
        );


      // ==========================================
      // GET MINIMUM ORDER QUANTITY
      // ==========================================

      const minimumOrderQuantity =
        Number(
          availableVariant.minimumOrderQuantity ||
          product.minOrderQty ||
          1
        );


      // ==========================================
      // GET WHOLESALE PRICE
      // ==========================================

      const wholesalePrice =
        Number(
          availableVariant.wholesalePrice ||
          product.wholesalePrice ||
          0
        );


      // ==========================================
      // GET EXISTING BULK CART
      // ==========================================

      let existingCart = [];

      try {

        existingCart =
          JSON.parse(
            localStorage.getItem(
              "bulkCart"
            ) || "[]"
          );

        if (
          !Array.isArray(
            existingCart
          )
        ) {

          existingCart = [];

        }

      } catch (error) {

        console.error(
          "Error reading bulk cart:",
          error
        );

        existingCart = [];

      }


      // ==========================================
      // CHECK DUPLICATE VARIANT
      // ==========================================

      const alreadyExists =
        existingCart.some(
          (item) =>
            Number(
              item.variantId
            ) ===
            Number(
              availableVariant.id
            )
        );


      if (alreadyExists) {

        setProducts(
          (previousProducts) =>
            previousProducts.map(
              (item) =>
                item.productId ===
                product.productId
                  ? {
                      ...item,
                      added: true,
                    }
                  : item
            )
        );

        setError(
          `${product.productName} is already in your bulk cart.`
        );

        return;
      }


      // ==========================================
      // CREATE BULK CART ITEM
      // ==========================================

      const cartItem = {

        productId:
          product.productId,

        productName:
          product.productName,

        brand:
          product.brand,

        categoryName:
          product.categoryName,

        imageUrl:
          product.imageUrl,

        variantId:
          availableVariant.id,

        color:
          availableVariant.color,

        size:
          availableVariant.size,

        sizeSystem:
          availableVariant.sizeSystem,

        sku:
          availableVariant.sku,

        wholesalePrice:
          wholesalePrice,

        quantity:
          minimumOrderQuantity,

        minimumOrderQuantity:
          minimumOrderQuantity,

        stockQuantity:
          stock,

        totalPrice:
          wholesalePrice *
          minimumOrderQuantity,
      };


      // ==========================================
      // UPDATE CART
      // ==========================================

      const updatedCart = [
        ...existingCart,
        cartItem,
      ];


      // ==========================================
      // SAVE TO LOCAL STORAGE
      // ==========================================

      localStorage.setItem(
        "bulkCart",
        JSON.stringify(
          updatedCart
        )
      );


      console.log(
        "Product added to bulk cart:",
        cartItem
      );

      console.log(
        "Updated bulk cart:",
        updatedCart
      );


      // ==========================================
      // CHANGE BUTTON TO ADDED
      // ==========================================

      setProducts(
        (previousProducts) =>
          previousProducts.map(
            (item) =>
              item.productId ===
              product.productId
                ? {
                    ...item,
                    added: true,
                  }
                : item
          )
      );

    } catch (err) {

      console.error(
        "Error adding product to bulk cart:",
        err
      );

      setError(
        err.response?.data?.message ||
        "Failed to add product to bulk cart."
      );

    } finally {

      setAddingProductId(null);

    }
  };


  // ==========================================
  // LOAD PRODUCTS + WISHLIST
  // ==========================================

  useEffect(() => {

    fetchProducts();
    fetchWishlist();

    // Refresh wishlist whenever user returns to this page
    const handleFocus = () => {
        fetchWishlist();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
        window.removeEventListener("focus", handleFocus);
    };

}, []);


  // ==========================================
  // UI
  // ==========================================

  return (

    <div className="flex min-h-screen bg-gray-50">

      {/* SIDEBAR */}

      <WholesalerSidebar />


      {/* MAIN CONTENT */}

      <div className="flex flex-1 flex-col">

        {/* HEADER */}

        <WholesalerHeader />


        <main className="flex-1 p-6">


          {/* PAGE HEADER */}

          <div className="mb-6 flex items-center justify-between">

            <div>

              <h1 className="text-2xl font-bold text-gray-900">
                Products
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Browse products and add them to your
                wholesale bulk order.
              </p>

            </div>


            {/* RIGHT SIDE */}

            <div className="flex items-center gap-3">


              {/* WISHLIST BUTTON */}

              <button
                type="button"
                onClick={() =>
                  window.location.href =
                    "/wholesaler/wishlist"
                }
                className="flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-3 text-red-500 transition hover:bg-red-50"
              >

                <Heart
                  size={19}
                  fill="currentColor"
                />

                <span className="text-sm font-semibold">
                  Wishlist
                </span>

                {!wishlistLoading && (
                  <span className="text-xs font-bold">
                    ({wishlistProductIds.size})
                  </span>
                )}

              </button>


              {/* PRODUCT COUNT */}

              <div className="flex items-center gap-2 rounded-lg bg-orange-50 px-4 py-3 text-[#e85d04]">

                <Package size={20} />

                <span className="text-sm font-semibold">
                  {products.length} Products
                </span>

              </div>

            </div>

          </div>


          {/* ERROR */}

          {error && (

            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">

              {error}

            </div>

          )}


          {/* LOADING */}

          {loading ? (

            <div className="flex min-h-[400px] items-center justify-center">

              <div className="flex items-center gap-2 text-gray-500">

                <Loader2
                  size={22}
                  className="animate-spin"
                />

                <span>
                  Loading products...
                </span>

              </div>

            </div>

          ) : products.length === 0 ? (


            /* NO PRODUCTS */

            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-gray-200 bg-white">

              <Package
                size={50}
                className="mb-4 text-gray-300"
              />

              <h2 className="text-lg font-semibold text-gray-700">
                No products available
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                No active products are available in
                the catalog.
              </p>

            </div>

          ) : (


            /* PRODUCT GRID */

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {products.map(
                (product) => (

                  <div
                    key={product.productId}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                  >


                    {/* IMAGE */}

                    <div className="relative flex h-52 items-center justify-center bg-gray-100">

                      {product.imageUrl ? (

                        <img
                          src={
                            product.imageUrl
                          }
                          alt={
                            product.productName
                          }
                          className="h-full w-full object-cover"
                        />

                      ) : (

                        <Package
                          size={55}
                          className="text-gray-300"
                        />

                      )}


                      {/* WISHLIST */}

                      <div className="absolute right-3 top-3">

                       <WishlistButton
    userId={wholesalerId}
    productId={product.id ?? product.productId}
    initialWishlisted={wishlistProductIds.has(
        Number(product.id ?? product.productId)
    )}
    onWishlistChange={handleWishlistChange}
/>

                      </div>

                    </div>


                    {/* PRODUCT DETAILS */}

                    <div className="p-4">


                      {/* BRAND */}

                      {product.brand && (

                        <p className="text-xs font-semibold uppercase tracking-wide text-[#e85d04]">

                          {product.brand}

                        </p>

                      )}


                      {/* NAME */}

                      <h2 className="mt-1 line-clamp-2 text-base font-bold text-gray-900">

                        {product.productName}

                      </h2>


                      {/* CATEGORY */}

                      {product.categoryName && (

                        <p className="mt-1 text-xs text-gray-500">

                          {product.categoryName}

                        </p>

                      )}


                      {/* PRICE */}

                      <div className="mt-3">

                        <p className="text-lg font-bold text-gray-900">

                          ₹
                          {
                            product.wholesalePrice
                          }

                        </p>

                        {product.minOrderQty && (

                          <p className="text-xs text-gray-500">

                            Min. Order:{" "}

                            {
                              product.minOrderQty
                            }

                          </p>

                        )}

                      </div>


                      {/* ADD TO BULK */}

                      <button
                        type="button"
                        disabled={
                          product.added ||
                          addingProductId ===
                            product.productId
                        }
                        onClick={() =>
                          handleAddProduct(
                            product
                          )
                        }
                        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                          product.added
                            ? "cursor-default bg-green-100 text-green-700"
                            : "bg-[#e85d04] text-white hover:bg-[#c94f00]"
                        }`}
                      >

                        {addingProductId ===
                        product.productId ? (

                          <>

                            <Loader2
                              size={18}
                              className="animate-spin"
                            />

                            Adding...

                          </>

                        ) : product.added ? (

                          <>

                            <Check
                              size={18}
                            />

                            ADDED

                          </>

                        ) : (

                          <>

                            <Plus
                              size={18}
                            />

                            ADD TO BULK

                          </>

                        )}

                      </button>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </main>

      </div>

    </div>

  );
};

export default WholesalerProducts;