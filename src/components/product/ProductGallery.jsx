import { ImageOff } from "lucide-react";
import { useState } from "react";

const ProductGallery = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  const getImageUrl = (image) => {
    return (
      image?.imageUrl ||
      image?.url ||
      image?.image ||
      null
    );
  };

  const validImages = images.filter(
    (image) => getImageUrl(image)
  );

  if (validImages.length === 0) {
    return (
      <div className="flex h-[450px] items-center justify-center rounded-lg bg-[#f7f7f7] text-gray-400">
        <div className="text-center">
          <ImageOff
            size={50}
            strokeWidth={1.2}
          />

          <p className="mt-3 text-sm">
            No product images
          </p>
        </div>
      </div>
    );
  }

  const currentImage =
    getImageUrl(validImages[selectedImage]);

  return (
    <div className="grid grid-cols-[80px_1fr] gap-4">

      {/* Thumbnails */}

      <div className="flex flex-col gap-3">

        {validImages.map((image, index) => {
          const imageUrl = getImageUrl(image);

          return (
            <button
              key={image.id ?? index}
              type="button"
              onClick={() => setSelectedImage(index)}
              className={`h-20 w-20 overflow-hidden rounded-md border-2 bg-[#f7f7f7] ${
                selectedImage === index
                  ? "border-[#e85d04]"
                  : "border-gray-200"
              }`}
            >
              <img
                src={imageUrl}
                alt={`Product ${index + 1}`}
                className="h-full w-full object-contain p-1"
              />
            </button>
          );
        })}

      </div>


      {/* Main Image */}

      <div className="flex h-[450px] items-center justify-center overflow-hidden rounded-lg bg-[#f7f7f7]">

        <img
          src={currentImage}
          alt="Product"
          className="h-full w-full object-contain p-8 transition duration-300"
        />

      </div>

    </div>
  );
};

export default ProductGallery;