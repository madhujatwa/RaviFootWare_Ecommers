
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getProductById } from "../../api/productApi";
import { getVariantsByProduct } from "../../api/productVariantApi";

import VariantSelector from "../../components/wholesaler/VariantSelector";
import QuantitySelector from "../../components/wholesaler/QuantitySelector";

import useCartStore from "../../store/cartStore";

const WholesaleProductDetails = () => {
    const { productId } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [variants, setVariants] = useState([]);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [quantity, setQuantity] = useState(12);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Zustand cart store
    const addToCart = useCartStore((state) => state.addToCart);

    // =========================================================
    // LOAD PRODUCT + VARIANTS
    // =========================================================
    useEffect(() => {
        const loadProductDetails = async () => {
            try {
                setLoading(true);
                setError("");

                // Get product
                const productData = await getProductById(productId);
                setProduct(productData);

                // Get variants
                const variantData =
                    await getVariantsByProduct(productId);

                console.log("Product:", productData);
                console.log("Variants:", variantData);

                if (!variantData || variantData.length === 0) {
                    setVariants([]);
                    setSelectedVariant(null);
                    return;
                }

                setVariants(variantData);

                // Select first variant
                const firstVariant = variantData[0];
                setSelectedVariant(firstVariant);

                // Set minimum quantity
                setQuantity(
                    Number(firstVariant.minimumOrderQuantity || 12)
                );
            } catch (err) {
                console.error(
                    "Error loading product details:",
                    err
                );

                setError(
                    err?.response?.data?.message ||
                    "Unable to load product details."
                );
            } finally {
                setLoading(false);
            }
        };

        if (productId) {
            loadProductDetails();
        }
    }, [productId]);

    // =========================================================
    // VARIANT CHANGE
    // =========================================================
    const handleVariantChange = (variant) => {
        setSelectedVariant(variant);

        const minimumQuantity = Number(
            variant?.minimumOrderQuantity || 12
        );

        setQuantity(minimumQuantity);
    };

    // =========================================================
    // QUANTITY CHANGE
    // =========================================================
    const handleQuantityChange = (newQuantity) => {
        if (!selectedVariant) {
            return;
        }

        const minimumQuantity = Number(
            selectedVariant.minimumOrderQuantity || 12
        );

        const stockQuantity = Number(
            selectedVariant.stockQuantity || 0
        );

        if (newQuantity < minimumQuantity) {
            setQuantity(minimumQuantity);
            return;
        }

        if (newQuantity > stockQuantity) {
            setQuantity(stockQuantity);
            return;
        }

        setQuantity(Number(newQuantity));
    };

    // =========================================================
    // ADD TO BULK CART
    // =========================================================
    const handleAddToBulk = () => {
        if (!product) {
            alert("Product not found.");
            return;
        }

        if (!selectedVariant) {
            alert("Please select a variant.");
            return;
        }

        const minimumQuantity = Number(
            selectedVariant.minimumOrderQuantity || 12
        );

        const stockQuantity = Number(
            selectedVariant.stockQuantity || 0
        );

        const wholesalePrice = Number(
            selectedVariant.wholesalePrice ??
            product.distributorPrice ??
            0
        );

        // Minimum quantity validation
        if (quantity < minimumQuantity) {
            alert(
                `Minimum order quantity is ${minimumQuantity} pairs.`
            );
            return;
        }

        // Stock validation
        if (quantity > stockQuantity) {
            alert(
                `Only ${stockQuantity} pairs are available.`
            );
            return;
        }

        // Price validation
        if (wholesalePrice <= 0) {
            alert("Product price is not available.");
            return;
        }

        // Cart item
        const cartItem = {
            productId: Number(product.id),
            variantId: Number(selectedVariant.id),

            productName: product.productName,
            brand: product.brand,

            color: selectedVariant.color,
            size: selectedVariant.size,
            sizeSystem: selectedVariant.sizeSystem,
            sku: selectedVariant.sku,

            wholesalePrice: wholesalePrice,
            price: wholesalePrice,

            quantity: Number(quantity),

            minimumOrderQuantity: minimumQuantity,
            stockQuantity: stockQuantity,

            totalPrice: wholesalePrice * Number(quantity),
            total: wholesalePrice * Number(quantity),
        };

        console.log("Adding to Bulk Cart:", cartItem);

        // Add to Zustand + localStorage
        addToCart(cartItem);

        alert(
            `${product.productName} added to bulk cart successfully.`
        );

        // Go directly to Bulk Orders
        navigate("/wholesaler/orders");
    };

    // =========================================================
    // LOADING
    // =========================================================
    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <p>Loading product...</p>
            </div>
        );
    }

    // =========================================================
    // ERROR
    // =========================================================
    if (error) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <p className="text-red-500">
                    {error}
                </p>
            </div>
        );
    }

    // =========================================================
    // PRODUCT NOT FOUND
    // =========================================================
    if (!product) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <p>Product not found.</p>
            </div>
        );
    }

    // =========================================================
    // UI
    // =========================================================
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-xl shadow p-6">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* PRODUCT INFO */}
                        <div>
                            <h1 className="text-3xl font-bold">
                                {product.productName}
                            </h1>

                            <p className="text-gray-600 mt-2">
                                Brand: {product.brand}
                            </p>

                            <p className="text-gray-600 mt-2">
                                Category: {product.categoryName}
                            </p>

                            <p className="mt-4">
                                {product.description}
                            </p>
                        </div>

                        {/* ORDER SECTION */}
                        <div>
                            <h2 className="text-xl font-semibold mb-4">
                                Select Variant
                            </h2>

                            {/* VARIANT */}
                            {variants.length > 0 ? (
                                <VariantSelector
                                    variants={variants}
                                    selectedVariant={selectedVariant}
                                    onVariantChange={
                                        handleVariantChange
                                    }
                                />
                            ) : (
                                <p className="text-red-500">
                                    No variants available for this product.
                                </p>
                            )}

                            {/* SELECTED VARIANT INFO */}
                            {selectedVariant && (
                                <div className="mt-5 p-4 bg-gray-100 rounded-lg">

                                    <p>
                                        <strong>Color:</strong>{" "}
                                        {selectedVariant.color}
                                    </p>

                                    <p>
                                        <strong>Size:</strong>{" "}
                                        {selectedVariant.size}
                                    </p>

                                    <p>
                                        <strong>Size System:</strong>{" "}
                                        {selectedVariant.sizeSystem}
                                    </p>

                                    <p>
                                        <strong>SKU:</strong>{" "}
                                        {selectedVariant.sku}
                                    </p>

                                    <p>
                                        <strong>Price:</strong>{" "}
                                        ₹{selectedVariant.wholesalePrice}
                                    </p>

                                    <p>
                                        <strong>Stock:</strong>{" "}
                                        {selectedVariant.stockQuantity}
                                    </p>

                                    <p>
                                        <strong>Minimum Order:</strong>{" "}
                                        {
                                            selectedVariant.minimumOrderQuantity ||
                                            12
                                        }{" "}
                                        pairs
                                    </p>
                                </div>
                            )}

                            {/* QUANTITY */}
                            {selectedVariant && (
                                <div className="mt-5">
                                    <QuantitySelector
                                        quantity={quantity}
                                        minimumQuantity={
                                            selectedVariant.minimumOrderQuantity ||
                                            12
                                        }
                                        stockQuantity={
                                            selectedVariant.stockQuantity
                                        }
                                        onQuantityChange={
                                            handleQuantityChange
                                        }
                                    />
                                </div>
                            )}

                            {/* ADD TO BULK */}
                            <button
                                onClick={handleAddToBulk}
                                disabled={!selectedVariant}
                                className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                            >
                                Add to Bulk
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WholesaleProductDetails;

