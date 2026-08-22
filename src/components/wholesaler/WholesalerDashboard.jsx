import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Package,
  ShoppingCart,
  Layers,
  CheckCircle,
  ArrowRight,
  RefreshCw,
  Store,
} from "lucide-react";

import WholesalerHeader from "../../components/wholesaler/WholesalerHeader";
import WholesalerSidebar from "../../components/wholesaler/WholesalerSidebar";

import {
  getAllProducts,
  getAvailableProducts,
  getAllCategories,
  getWholesalerByEmail,
} from "../../api/wholesalerApi";


const WholesalerDashboard = () => {

  const [mobileOpen, setMobileOpen] = useState(false);

  const [products, setProducts] = useState([]);
  const [availableProducts, setAvailableProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [wholesaler, setWholesaler] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  const fullName =
    localStorage.getItem("fullName") || "Wholesaler";

  const email =
    localStorage.getItem("email");


  const loadDashboard = async () => {

    try {

      setLoading(true);
      setError("");

      const [
        productsData,
        availableData,
        categoriesData,
      ] = await Promise.all([
        getAllProducts(),
        getAvailableProducts(),
        getAllCategories(),
      ]);


      setProducts(productsData || []);
      setAvailableProducts(availableData || []);
      setCategories(categoriesData || []);


      if (email) {

        try {

          const wholesalerData =
            await getWholesalerByEmail(email);

          setWholesaler(wholesalerData);

        } catch (wholesalerError) {

          console.log(
            "Wholesaler profile could not be loaded",
            wholesalerError
          );

        }
      }

    } catch (err) {

      console.error(err);

      setError(
        "Unable to load dashboard data."
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {

    loadDashboard();

  }, []);


  return (
    <div className="min-h-screen bg-[#f7f7f7]">


      {/* Sidebar */}

      <div className="lg:flex">

        <WholesalerSidebar
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />


        {/* Main Area */}

        <div className="min-w-0 flex-1">


          {/* Header */}

          <WholesalerHeader
            setMobileOpen={setMobileOpen}
          />


          <main className="p-4 sm:p-6 lg:p-8">


            {/* Welcome */}

            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">

              <div>

                <p className="mb-1 text-sm font-semibold text-[#e85d04]">
                  WELCOME TO RAVI FOOTWEAR
                </p>

                <h1 className="text-2xl font-extrabold text-[#171717] sm:text-3xl">
                  Welcome back, {fullName} 👋
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                  Manage your wholesale footwear business from one place.
                </p>

              </div>


              <button
                onClick={loadDashboard}
                className="
                  flex w-fit items-center gap-2
                  rounded-lg border border-gray-200
                  bg-white px-4 py-2.5
                  text-sm font-semibold text-gray-700
                  shadow-sm
                  transition
                  hover:border-[#e85d04]
                  hover:text-[#e85d04]
                "
              >

                <RefreshCw size={17} />

                Refresh

              </button>

            </div>


            {/* Error */}

            {error && (

              <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>

            )}


            {/* Stats */}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">


              {/* Products */}

              <StatCard
                title="Total Products"
                value={loading ? "..." : products.length}
                icon={Package}
                description="Products available in catalog"
              />


              {/* Stock */}

              <StatCard
                title="In Stock"
                value={
                  loading
                    ? "..."
                    : availableProducts.length
                }
                icon={CheckCircle}
                description="Currently available"
                orange
              />


              {/* Categories */}

              <StatCard
                title="Categories"
                value={
                  loading
                    ? "..."
                    : categories.length
                }
                icon={Layers}
                description="Footwear categories"
              />


              {/* Business */}

              <StatCard
                title="Account Status"
                value={
                  wholesaler?.status ||
                  "Active"
                }
                icon={Store}
                description="Wholesale account"
                orange
              />

            </div>


            {/* Quick Actions */}

            <section className="mt-8">

              <div className="mb-4">

                <h2 className="text-xl font-bold text-[#171717]">
                  Quick Actions
                </h2>

                <p className="text-sm text-gray-500">
                  Quickly access your wholesale business tools.
                </p>

              </div>


              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">


                <Link
                  to="/wholesaler/products"
                  className="
                    group rounded-xl
                    border border-gray-200
                    bg-white p-6
                    shadow-sm
                    transition
                    hover:-translate-y-1
                    hover:border-[#e85d04]
                    hover:shadow-md
                  "
                >

                  <div className="flex items-center justify-between">

                    <div
                      className="
                        flex h-12 w-12
                        items-center justify-center
                        rounded-lg
                        bg-[#171717]
                        text-white
                        transition
                        group-hover:bg-[#e85d04]
                      "
                    >
                      <Package size={23} />
                    </div>


                    <ArrowRight
                      size={20}
                      className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#e85d04]"
                    />

                  </div>


                  <h3 className="mt-5 text-lg font-bold text-[#171717]">
                    Browse Products
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Explore footwear products available for wholesale purchase.
                  </p>

                </Link>


                <Link
                  to="/wholesaler/orders"
                  className="
                    group rounded-xl
                    border border-gray-200
                    bg-white p-6
                    shadow-sm
                    transition
                    hover:-translate-y-1
                    hover:border-[#e85d04]
                    hover:shadow-md
                  "
                >

                  <div className="flex items-center justify-between">

                    <div
                      className="
                        flex h-12 w-12
                        items-center justify-center
                        rounded-lg
                        bg-[#e85d04]
                        text-white
                      "
                    >
                      <ShoppingCart size={23} />
                    </div>


                    <ArrowRight
                      size={20}
                      className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#e85d04]"
                    />

                  </div>


                  <h3 className="mt-5 text-lg font-bold text-[#171717]">
                    Bulk Orders
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Manage your bulk footwear orders and purchase requirements.
                  </p>

                </Link>

              </div>

            </section>


            {/* Products */}

            <section className="mt-8">

              <div className="mb-4 flex items-center justify-between">

                <div>

                  <h2 className="text-xl font-bold text-[#171717]">
                    Product Catalog
                  </h2>

                  <p className="text-sm text-gray-500">
                    Latest products from Ravi Footwear.
                  </p>

                </div>


                <Link
                  to="/wholesaler/products"
                  className="flex items-center gap-1 text-sm font-semibold text-[#e85d04] hover:underline"
                >
                  View All
                  <ArrowRight size={16} />
                </Link>

              </div>


              {loading ? (

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                  {[1, 2, 3].map((item) => (

                    <div
                      key={item}
                      className="h-64 animate-pulse rounded-xl bg-gray-200"
                    />

                  ))}

                </div>

              ) : products.length === 0 ? (

                <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">

                  <Package
                    size={40}
                    className="mx-auto text-gray-400"
                  />

                  <h3 className="mt-3 font-semibold text-gray-700">
                    No Products Available
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Products will appear here once they are added.
                  </p>

                </div>

              ) : (

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                  {products.slice(0, 3).map((product) => (

                    <ProductCard
                      key={product.id || product.productId}
                      product={product}
                    />

                  ))}

                </div>

              )}

            </section>


          </main>

        </div>

      </div>

    </div>
  );
};


// ==========================================
// STAT CARD
// ==========================================

const StatCard = ({
  title,
  value,
  icon: Icon,
  description,
  orange = false,
}) => {

  return (
    <div
      className="
        rounded-xl
        border border-gray-200
        bg-white
        p-5
        shadow-sm
        transition
        hover:-translate-y-1
        hover:shadow-md
      "
    >

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h3
            className={`
              mt-2 text-2xl font-extrabold
              ${
                orange
                  ? "text-[#e85d04]"
                  : "text-[#171717]"
              }
            `}
          >
            {value}
          </h3>

        </div>


        <div
          className={`
            flex h-11 w-11
            items-center justify-center
            rounded-lg
            ${
              orange
                ? "bg-orange-50 text-[#e85d04]"
                : "bg-gray-100 text-[#171717]"
            }
          `}
        >

          <Icon size={21} />

        </div>

      </div>


      <p className="mt-4 text-xs text-gray-400">
        {description}
      </p>

    </div>
  );
};


// ==========================================
// PRODUCT CARD
// ==========================================

const ProductCard = ({ product }) => {

  const productId =
    product.id || product.productId;


  const productName =
    product.name ||
    product.productName ||
    "Footwear Product";


  const brand =
    product.brand ||
    "Ravi Footwear";


  const price =
    product.price ??
    product.sellingPrice ??
    product.wholesalePrice ??
    0;


  return (
    <div
      className="
        overflow-hidden
        rounded-xl
        border border-gray-200
        bg-white
        shadow-sm
        transition
        hover:-translate-y-1
        hover:shadow-md
      "
    >

      {/* Image */}

      <div className="flex h-48 items-center justify-center bg-[#f8f5f1]">

        {product.imageUrl ||
        product.image ? (

          <img
            src={
              product.imageUrl ||
              product.image
            }
            alt={productName}
            className="h-full w-full object-contain p-5"
          />

        ) : (

          <Package
            size={55}
            className="text-gray-300"
          />

        )}

      </div>


      {/* Content */}

      <div className="p-5">

        <p className="text-xs font-semibold uppercase tracking-wide text-[#e85d04]">
          {brand}
        </p>


        <h3 className="mt-1 truncate font-bold text-[#171717]">
          {productName}
        </h3>


        <div className="mt-3 flex items-center justify-between">

          <p className="text-lg font-extrabold text-[#171717]">
            ₹{Number(price).toLocaleString("en-IN")}
          </p>


          <Link
            to={`/wholesaler/products/${productId}`}
            className="
              rounded-lg
              bg-[#171717]
              px-3 py-2
              text-xs font-semibold
              text-white
              transition
              hover:bg-[#e85d04]
            "
          >
            View
          </Link>

        </div>

      </div>

    </div>
  );
};


export default WholesalerDashboard;