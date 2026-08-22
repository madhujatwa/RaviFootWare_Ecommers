import { ImageOff, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

import productImageApi from "../../api/productImageApi";

const ProductImage = ({
  productId,
  alt = "Product",
  className = "",
}) => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadImage = async () => {
      try {
        setLoading(true);

        const data =
          await productImageApi.getPrimaryImage(productId);

        if (mounted) {
          setImage(data);
        }
      } catch (error) {
        if (mounted) {
          setImage(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    if (productId) {
      loadImage();
    }

    return () => {
      mounted = false;
    };
  }, [productId]);

  if (loading) {
    return (
      <div
        className={`flex items-center justify-center bg-[#f7f7f7] ${className}`}
      >
        <Loader2
          size={24}
          className="animate-spin text-gray-300"
        />
      </div>
    );
  }

  /*
   * ProductImageResponse ka exact field
   * Swagger response ke according verify karna hoga.
   *
   * Common possibilities:
   * imageUrl / url / image
   */

  const imageUrl =
    image?.imageUrl ||
    image?.url ||
    image?.image;

  if (!imageUrl) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#f7f7f7] text-gray-400 ${className}`}
      >
        <ImageOff
          size={38}
          strokeWidth={1.2}
        />

        <span className="mt-2 text-xs">
          No image
        </span>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      className={`object-contain ${className}`}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  );
};

export default ProductImage;