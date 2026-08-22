import {
  Truck,
  RotateCcw,
  Tag,
  ShieldCheck,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "On selected orders",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "7 days return policy",
  },
  {
    icon: Tag,
    title: "Wholesale Prices",
    description: "Best B2B pricing",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    description: "100% secure checkout",
  },
  {
    icon: BadgeCheck,
    title: "Original Products",
    description: "100% genuine products",
  },
];

const FeatureStrip = () => {
  return (
    <section className="w-full bg-white py-5">
      <div className="mx-auto max-w-[1200px]">

        <div className="grid grid-cols-2 overflow-hidden rounded-md border border-gray-200 bg-white md:grid-cols-3 lg:grid-cols-5">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className={`
                  flex items-center gap-3 px-4 py-4
                  transition hover:bg-[#fff7f1]
                  ${index !== features.length - 1 ? "lg:border-r" : ""}
                  border-gray-200
                `}
              >

                {/* Icon */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff0e6] text-[#e85d04]">
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                  />
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-xs font-bold text-[#171717] sm:text-sm">
                    {feature.title}
                  </h3>

                  <p className="mt-0.5 text-[10px] text-gray-500 sm:text-xs">
                    {feature.description}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default FeatureStrip;