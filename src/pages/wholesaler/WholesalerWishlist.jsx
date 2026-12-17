
import { useEffect, useState } from "react";

import {
    Package,
    Plus,
    Check,
    Loader2,
    ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import WholesalerHeader from "../../components/wholesaler/WholesalerHeader";
import WholesalerSidebar from "../../components/wholesaler/WholesalerSidebar";

import wishlistApi from "../../api/wishlistApi";
import axiosClient from "../../api/axiosClient";

import WishlistButton from "../../components/wholesaler/WishlistButton";

const WholesalerWishlist = () => {
    const navigate = useNavigate();

    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [addingProductId, setAddingProductId] =
        useState(null);

    const wholesalerId =
        localStorage.getItem("userId");

    // ==========================================
    // FETCH WISHLIST
    // ==========================================

    const fetchWishlist = async () => {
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
                await wishlistApi.getWishlist(
                    wholesalerId
                );

            console.log(
                "WISHLIST API RESPONSE:",
                data
            );

            /*
             * Backend normally returns:
             *
             * [
             *   {
             *      id: 1,
             *      product: {
             *          id: 10,
             *          productName: "...",
             *          ...
             *      }
             *   }
             * ]
             */

            const wishlistProducts =
                (data || [])
                    .map((item) => {
                        const product =
                            item?.product;

                        if (!product) {
                            return null;
                        }

                        return {
                            ...product,
                            wishlistId:
                                item.id,
                        };
                    })
                    .filter(Boolean);

            setWishlist(
                wishlistProducts
            );
        } catch (err) {
            console.error(
                "Error fetching wishlist:",
                err
            );

            setError(
                err?.response?.data?.message ||
                    "Failed to load wishlist."
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // REMOVE FROM WISHLIST
    // ==========================================

    const handleWishlistChange = (
        productId,
        isWishlisted
    ) => {
        if (!isWishlisted) {
            setWishlist(
                (previousWishlist) =>
                    previousWishlist.filter(
                        (product) =>
                            Number(
                                product.id ??
                                    product.productId
                            ) !==
                            Number(productId)
                    )
            );
        }
    };

    // ==========================================
    // ADD TO BULK CART
    // ==========================================

    const handleAddProduct = async (
        product
    ) => {
        try {
            setAddingProductId(
                product.id ??
                    product.productId
            );

            setError("");

            const productId =
                product.id ??
                product.productId;

            console.log(
                "ADDING WISHLIST PRODUCT:",
                product
            );

            // Get variants
            const response =
                await axiosClient.get(
                    `/product-variants/product/${productId}`
                );

            const variants =
                response.data || [];

            if (variants.length === 0) {
                setError(
                    `No variants available for ${product.productName}.`
                );
                return;
            }

            // Find first available variant
            const availableVariant =
                variants.find(
                    (variant) =>
                        Number(
                            variant.stockQuantity ||
                                0
                        ) > 0
                );

            if (!availableVariant) {
                setError(
                    `No stock available for ${product.productName}.`
                );
                return;
            }

            const stock = Number(
                availableVariant.stockQuantity ||
                    0
            );

            const minimumOrderQuantity =
                Number(
                    availableVariant.minimumOrderQuantity ||
                        product.minOrderQty ||
                        1
                );

            const wholesalePrice =
                Number(
                    availableVariant.wholesalePrice ||
                        product.wholesalePrice ||
                        0
                );

            // Existing cart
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
            } catch {
                existingCart = [];
            }

            // Check duplicate variant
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
                setWishlist(
                    (previousWishlist) =>
                        previousWishlist.map(
                            (item) =>
                                Number(
                                    item.id ??
                                        item.productId
                                ) ===
                                Number(productId)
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

            // Create cart item
            const cartItem = {
                productId:
                    productId,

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

            // Save cart
            const updatedCart = [
                ...existingCart,
                cartItem,
            ];

            localStorage.setItem(
                "bulkCart",
                JSON.stringify(
                    updatedCart
                )
            );

            // Change button to ADDED
            setWishlist(
                (previousWishlist) =>
                    previousWishlist.map(
                        (item) =>
                            Number(
                                item.id ??
                                    item.productId
                            ) ===
                            Number(productId)
                                ? {
                                      ...item,
                                      added: true,
                                  }
                                : item
                    )
            );
        } catch (err) {
            console.error(
                "Error adding wishlist product to cart:",
                err
            );

            setError(
                err?.response?.data?.message ||
                    "Failed to add product to bulk cart."
            );
        } finally {
            setAddingProductId(null);
        }
    };

    // ==========================================
    // LOAD WISHLIST
    // ==========================================

    useEffect(() => {
        fetchWishlist();
    }, []);

    // ==========================================
    // UI
    // ==========================================

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* SIDEBAR */}
            <WholesalerSidebar />

            {/* MAIN */}
            <div className="flex flex-1 flex-col">
                {/* HEADER */}
                <WholesalerHeader />

                <main className="flex-1 p-6">
                    {/* PAGE HEADER */}
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate(
                                            "/wholesaler/products"
                                        )
                                    }
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100"
                                >
                                    <ArrowLeft
                                        size={18}
                                    />
                                </button>

                                <h1 className="text-2xl font-bold text-gray-900">
                                    My Wishlist
                                </h1>
                            </div>

                            <p className="mt-2 text-sm text-gray-500">
                                Products you have
                                added to your
                                wishlist.
                            </p>
                        </div>

                        {/* COUNT */}
                        <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-red-500">
                            <span className="text-lg">
                                ❤️
                            </span>

                            <span className="text-sm font-semibold">
                                {wishlist.length}{" "}
                                Products
                            </span>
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
                                    Loading
                                    wishlist...
                                </span>
                            </div>
                        </div>
                    ) : wishlist.length ===
                      0 ? (
                        /* EMPTY */
                        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-gray-200 bg-white">
                            <div className="mb-4 text-5xl">
                                ♡
                            </div>

                            <h2 className="text-lg font-semibold text-gray-700">
                                Your wishlist is
                                empty
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Add products to
                                your wishlist
                                and they will
                                appear here.
                            </p>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate(
                                        "/wholesaler/products"
                                    )
                                }
                                className="mt-5 rounded-lg bg-[#e85d04] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c94f00]"
                            >
                                Browse Products
                            </button>
                        </div>
                    ) : (
                        /* PRODUCT GRID */
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {wishlist.map(
                                (product) => {
                                    const productId =
                                        product.id ??
                                        product.productId;

                                    return (
                                        <div
                                            key={
                                                productId
                                            }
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
                                                        size={
                                                            55
                                                        }
                                                        className="text-gray-300"
                                                    />
                                                )}

                                                {/* HEART */}
                                                <div className="absolute right-3 top-3">
                                                    <WishlistButton
                                                        userId={
                                                            wholesalerId
                                                        }
                                                        productId={
                                                            productId
                                                        }
                                                        initialWishlisted={
                                                            true
                                                        }
                                                        onWishlistChange={
                                                            handleWishlistChange
                                                        }
                                                    />
                                                </div>
                                            </div>

                                            {/* DETAILS */}
                                            <div className="p-4">
                                                {/* BRAND */}
                                                {product.brand && (
                                                    <p className="text-xs font-semibold uppercase tracking-wide text-[#e85d04]">
                                                        {
                                                            product.brand
                                                        }
                                                    </p>
                                                )}

                                                {/* NAME */}
                                                <h2 className="mt-1 line-clamp-2 text-base font-bold text-gray-900">
                                                    {
                                                        product.productName
                                                    }
                                                </h2>

                                                {/* CATEGORY */}
                                                {product.categoryName && (
                                                    <p className="mt-1 text-xs text-gray-500">
                                                        {
                                                            product.categoryName
                                                        }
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
                                                            Min.
                                                            Order:{" "}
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
                                                            productId
                                                    }
                                                    onClick={() =>
                                                        handleAddProduct(
                                                            product
                                                        )
                                                    }
                                                    className={`
                                                        mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition
                                                        ${
                                                            product.added
                                                                ? "cursor-default bg-green-100 text-green-700"
                                                                : "bg-[#e85d04] text-white hover:bg-[#c94f00]"
                                                        }
                                                    `}
                                                >
                                                    {addingProductId ===
                                                    productId ? (
                                                        <>
                                                            <Loader2
                                                                size={
                                                                    18
                                                                }
                                                                className="animate-spin"
                                                            />
                                                            Adding...
                                                        </>
                                                    ) : product.added ? (
                                                        <>
                                                            <Check
                                                                size={
                                                                    18
                                                                }
                                                            />
                                                            ADDED
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Plus
                                                                size={
                                                                    18
                                                                }
                                                            />
                                                            ADD TO
                                                            BULK
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    );
                                }
                            )}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default WholesalerWishlist;

