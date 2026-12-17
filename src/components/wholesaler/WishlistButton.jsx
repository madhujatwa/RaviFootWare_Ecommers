
import { useEffect, useState } from "react";
import wishlistApi from "../../api/wishlistApi";

const WishlistButton = ({
    userId,
    productId,
    initialWishlisted = false,
    onWishlistChange,
}) => {

    const [isWishlisted, setIsWishlisted] =
        useState(initialWishlisted);

    const [loading, setLoading] = useState(false);

    // Sync with parent state
    useEffect(() => {
        setIsWishlisted(initialWishlisted);
    }, [initialWishlisted]);

    const handleWishlist = async () => {

        if (loading) return;

        try {
            setLoading(true);

         if (isWishlisted) {
    const response = await wishlistApi.removeFromWishlist(
        userId,
        productId
    );

    console.log("WISHLIST REMOVE RESPONSE:", response);

    setIsWishlisted(false);
    onWishlistChange?.(productId, false);

    window.dispatchEvent(new Event("wishlist-updated"));
}
            
            else {

                await wishlistApi.addToWishlist(
                    userId,
                    productId
                );

                setIsWishlisted(true);

                onWishlistChange?.(
                    productId,
                    true
                );
            }

            // Notify other wishlist components
            window.dispatchEvent(
                new Event("wishlist-updated")
            );

        } catch (error) {

            console.error(
                "Wishlist operation failed:",
                error
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleWishlist}
            disabled={loading}
            className={`
                w-10 h-10 rounded-full
                flex items-center justify-center
                transition-all duration-200
                border
                ${
                    isWishlisted
                        ? "bg-red-50 border-red-200"
                        : "bg-white border-gray-200 hover:bg-gray-50"
                }
                ${loading ? "opacity-50 cursor-not-allowed" : ""}
            `}
            title={
                isWishlisted
                    ? "Remove from Wishlist"
                    : "Add to Wishlist"
            }
        >
            <span
                className={`
                    text-xl transition-transform duration-200
                    ${isWishlisted ? "scale-110" : ""}
                `}
            >
                {isWishlisted ? "❤️" : "♡"}
            </span>
        </button>
    );
};

export default WishlistButton;
