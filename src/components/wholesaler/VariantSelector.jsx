
import React from "react";

const VariantSelector = ({
    variants,
    selectedVariant,
    setSelectedVariant,
}) => {
    if (!variants || variants.length === 0) {
        return (
            <p className="text-red-500">
                No variants available for this product.
            </p>
        );
    }

    return (
        <div className="space-y-3">
            <h3 className="font-semibold text-lg">
                Select Variant
            </h3>

            <div className="flex flex-wrap gap-3">
                {variants.map((variant) => (
                    <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-5 py-3 rounded-lg border transition ${
                            selectedVariant?.id === variant.id
                                ? "bg-orange-500 text-white border-orange-500"
                                : "border-gray-300 hover:border-orange-500"
                        }`}
                    >
                        <div className="font-semibold">
                            Size {variant.size}
                        </div>

                        <div className="text-sm">
                            {variant.sizeSystem} · {variant.color}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default VariantSelector;

