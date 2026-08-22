import { ArrowRight, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const HeroBanner = () => {
  return (
    <section className="w-full">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-md bg-[#f8eee5]">

        {/* Decorative background circles */}
        <div className="absolute right-[-80px] top-[-100px] h-[280px] w-[280px] rounded-full bg-[#f1dfd0]" />

        <div className="absolute bottom-[-120px] right-[260px] h-[220px] w-[220px] rounded-full bg-[#f3e3d6]" />


        <div className="relative grid min-h-[360px] grid-cols-1 items-center lg:grid-cols-2">

          {/* ================= LEFT CONTENT ================= */}

          <div className="z-10 px-8 py-12 sm:px-12 lg:px-14">

            <p className="text-4xl font-extrabold leading-none tracking-tight text-[#171717] sm:text-5xl">
              STEP INTO
            </p>

            <h1 className="mt-1 text-4xl font-extrabold leading-tight tracking-tight text-[#e85d04] sm:text-5xl">
              COMFORT & STYLE
            </h1>

            <p className="mt-5 text-base font-medium text-gray-700 sm:text-lg">
              Premium Shoes Collection
            </p>

            <p className="mt-1 text-sm text-gray-600 sm:text-base">
              For Men, Women & Children
            </p>


            {/* Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">

              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-md bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e85d04]"
              >
                <ShoppingBag size={17} />

                Shop Now
              </Link>


              <Link
                to="/wholesale"
                className="inline-flex items-center gap-2 rounded-md border border-gray-400 bg-white/70 px-6 py-3 text-sm font-semibold text-[#171717] transition hover:border-[#e85d04] hover:text-[#e85d04]"
              >
                Explore Wholesale

                <ArrowRight size={17} />
              </Link>

            </div>

          </div>


          {/* ================= RIGHT VISUAL ================= */}

          <div className="relative flex min-h-[280px] items-center justify-center px-6 pb-10 pt-4 lg:min-h-[360px] lg:px-2 lg:pb-0">

            {/* Large circle */}
            <div className="absolute h-[230px] w-[230px] rounded-full bg-[#f0dfd2] sm:h-[270px] sm:w-[270px]" />


            {/* Shoe 1 */}
            <div className="absolute left-[8%] top-[25%] z-20 rotate-[-18deg] drop-shadow-2xl sm:left-[5%]">
              <div className="flex h-[100px] w-[190px] rotate-[10deg] items-center justify-center rounded-[50%] bg-[#172943] shadow-xl sm:h-[115px] sm:w-[215px]">
                <div className="h-[22px] w-[155px] rounded-full bg-white" />
              </div>
            </div>


            {/* Shoe 2 */}
            <div className="absolute right-[24%] top-[20%] z-30 rotate-[8deg] drop-shadow-2xl">
              <div className="flex h-[90px] w-[175px] items-center justify-center rounded-[50%] bg-[#ed9c91] shadow-xl sm:h-[105px] sm:w-[200px]">
                <div className="h-[20px] w-[145px] rounded-full bg-white" />
              </div>
            </div>


            {/* Shoe 3 */}
            <div className="absolute bottom-[18%] right-[3%] z-20 rotate-[12deg] drop-shadow-2xl">
              <div className="flex h-[95px] w-[185px] items-center justify-center rounded-[50%] bg-[#8a451d] shadow-xl sm:h-[110px] sm:w-[205px]">
                <div className="h-[23px] w-[155px] rounded-full bg-[#171717]" />
              </div>
            </div>


            {/* Small floating labels */}
            <span className="absolute bottom-8 left-8 hidden rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-gray-700 shadow-sm sm:block">
              Premium Collection
            </span>

          </div>

        </div>

      </div>
    </section>
  );
};

export default HeroBanner;