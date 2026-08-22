import {
  Baby,
  Dumbbell,
  Gift,
  GraduationCap,
  Heart,
  Shirt,
  Sparkles,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";

const categories = [
  {
    name: "Men",
    description: "Shoes for men",
    icon: Users,
    path: "/products?gender=MEN",
  },
  {
    name: "Women",
    description: "Shoes for women",
    icon: Heart,
    path: "/products?gender=WOMEN",
  },
  {
    name: "Children",
    description: "Shoes for kids",
    icon: Baby,
    path: "/products?gender=CHILDREN",
  },
  {
    name: "Wedding",
    description: "Wedding collection",
    icon: Gift,
    path: "/categories/wedding",
  },
  {
    name: "Sports",
    description: "Sports footwear",
    icon: Dumbbell,
    path: "/categories/sports",
  },
  {
    name: "Casual",
    description: "Everyday footwear",
    icon: Shirt,
    path: "/categories/casual",
  },
  {
    name: "Formal",
    description: "Formal footwear",
    icon: GraduationCap,
    path: "/categories/formal",
  },
  {
    name: "New Arrivals",
    description: "Latest collection",
    icon: Sparkles,
    path: "/products?sort=new",
  },
];

const CategorySection = () => {
  return (
    <section className="w-full bg-[#fafafa] py-10 sm:py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">

        {/* ================= HEADER ================= */}

        <div className="mb-7 flex items-end justify-between">

          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[2px] text-[#e85d04]">
              Shop By
            </p>

            <h2 className="text-2xl font-extrabold text-[#171717] sm:text-3xl">
              Categories
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Find the perfect footwear for every occasion.
            </p>
          </div>

          <Link
            to="/categories"
            className="hidden text-sm font-semibold text-[#e85d04] transition hover:text-[#171717] sm:block"
          >
            View All →
          </Link>

        </div>


        {/* ================= CATEGORY GRID ================= */}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                to={category.path}
                className="group flex min-h-[145px] flex-col items-center justify-center rounded-md border border-gray-200 bg-white px-3 py-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#e85d04] hover:shadow-md"
              >

                {/* Icon Circle */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fff1e8] text-[#e85d04] transition group-hover:bg-[#e85d04] group-hover:text-white">

                  <Icon
                    size={25}
                    strokeWidth={1.7}
                  />

                </div>


                {/* Name */}
                <h3 className="mt-4 text-sm font-bold text-[#171717]">
                  {category.name}
                </h3>


                {/* Description */}
                <p className="mt-1 text-[10px] text-gray-500">
                  {category.description}
                </p>

              </Link>
            );
          })}

        </div>


        {/* Mobile View All */}

        <div className="mt-5 text-center sm:hidden">
          <Link
            to="/categories"
            className="text-sm font-semibold text-[#e85d04]"
          >
            View All Categories →
          </Link>
        </div>

      </div>
    </section>
  );
};

export default CategorySection;