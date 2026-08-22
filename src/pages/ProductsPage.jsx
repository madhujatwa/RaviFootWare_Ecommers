import { useEffect, useState } from "react";
import { ChevronRight, Loader2 } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

import TopBar from "../components/layout/TopBar";
import Header from "../components/layout/Header";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import ProductFilters from "../components/product/ProductFilters";
import ProductGrid from "../components/product/ProductGrid";

import useProductStore from "../store/productStore";


const ProductsPage = () => {

  // ==========================================
  // URL PARAMETERS
  // ==========================================

  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");
  const searchQuery = searchParams.get("search");


  // ==========================================
  // PRODUCT STORE
  // ==========================================

  const {
    products,
    loading,
    error,

    fetchProducts,
    searchProducts,
    fetchProductsByGender,
    fetchProductsByBrand,
    fetchProductsByPriceRange,
    fetchProductsBySize,
    fetchAvailableProducts,
    fetchByCategoryName,

  } = useProductStore();


  // ==========================================
  // FILTER STATES
  // ==========================================

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");
  const [brand, setBrand] = useState("");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [size, setSize] = useState("");
  const [sizeSystem, setSizeSystem] = useState("");

  const [inStock, setInStock] = useState(false);


  // ==========================================
  // LOAD PRODUCTS
  // ==========================================

  useEffect(() => {

    /*
     * Priority:
     *
     * 1. Search
     * 2. Category
     * 3. All Products
     */

    if (searchQuery) {

      setSearch(searchQuery);

      searchProducts(searchQuery);

    } else if (category) {

      setSearch("");

      fetchByCategoryName(category);

    } else {

      setSearch("");

      fetchProducts();

    }

  }, [
    searchQuery,
    category,
    fetchProducts,
    searchProducts,
    fetchByCategoryName,
  ]);


  // ==========================================
  // APPLY FILTERS
  // ==========================================

  const handleApplyFilters = async () => {

    // ------------------------------------------
    // SEARCH
    // ------------------------------------------

    if (search.trim()) {

      await searchProducts(
        search.trim()
      );

      return;
    }


    // ------------------------------------------
    // GENDER
    // ------------------------------------------

    if (gender) {

      await fetchProductsByGender(
        gender
      );

      return;
    }


    // ------------------------------------------
    // BRAND
    // ------------------------------------------

    if (brand.trim()) {

      await fetchProductsByBrand(
        brand.trim()
      );

      return;
    }


    // ------------------------------------------
    // PRICE RANGE
    // ------------------------------------------

    if (minPrice && maxPrice) {

      await fetchProductsByPriceRange(
        Number(minPrice),
        Number(maxPrice)
      );

      return;
    }


    // ------------------------------------------
    // SIZE
    // ------------------------------------------

    if (size) {

      await fetchProductsBySize(
        size,
        sizeSystem
      );

      return;
    }


    // ------------------------------------------
    // STOCK
    // ------------------------------------------

    if (inStock) {

      await fetchAvailableProducts();

      return;
    }


    // ------------------------------------------
    // DEFAULT
    // ------------------------------------------

    await fetchProducts();

  };


  // ==========================================
  // RESET FILTERS
  // ==========================================

  const handleReset = async () => {

    setSearch("");
    setGender("");
    setBrand("");

    setMinPrice("");
    setMaxPrice("");

    setSize("");
    setSizeSystem("");

    setInStock(false);

    await fetchProducts();

  };


  // ==========================================
  // PAGE TITLE
  // ==========================================

  const getPageTitle = () => {

    if (searchQuery) {

      return `Search Results for "${searchQuery}"`;

    }

    if (category) {

      return `${category} Collection`;

    }

    return "All Products";

  };


  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen bg-[#fafafa]">


      {/* ===================================== */}
      {/* TOP BAR */}
      {/* ===================================== */}

      <TopBar />


      {/* ===================================== */}
      {/* HEADER */}
      {/* ===================================== */}

      <Header />


      {/* ===================================== */}
      {/* NAVBAR */}
      {/* ===================================== */}

      <Navbar />


      <main>


        {/* ===================================== */}
        {/* BREADCRUMB */}
        {/* ===================================== */}

        <div className="border-b border-gray-200 bg-white">

          <div className="mx-auto flex max-w-[1200px] items-center gap-2 px-4 py-4 text-xs text-gray-500 sm:px-6">

            <Link
              to="/"
              className="hover:text-[#e85d04]"
            >
              Home
            </Link>

            <ChevronRight size={14} />

            <span className="font-medium text-gray-800">
              Products
            </span>

          </div>

        </div>


        {/* ===================================== */}
        {/* MAIN CONTENT */}
        {/* ===================================== */}

        <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">


          {/* ===================================== */}
          {/* PAGE HEADER */}
          {/* ===================================== */}

          <div className="mb-7">

            <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e85d04]">
              FootWare Collection
            </p>

            <h1 className="mt-1 text-3xl font-extrabold text-gray-900">

              {getPageTitle()}

            </h1>

            <p className="mt-2 text-sm text-gray-500">

              {searchQuery
                ? `Showing products matching "${searchQuery}".`
                : "Explore our complete footwear collection."
              }

            </p>

          </div>


          {/* ===================================== */}
          {/* CONTENT GRID */}
          {/* ===================================== */}

          <div className="grid gap-6 lg:grid-cols-[250px_1fr]">


            {/* ================================= */}
            {/* FILTERS */}
            {/* ================================= */}

            <ProductFilters

              search={search}
              setSearch={setSearch}

              gender={gender}
              setGender={setGender}

              brand={brand}
              setBrand={setBrand}

              minPrice={minPrice}
              setMinPrice={setMinPrice}

              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}

              size={size}
              setSize={setSize}

              sizeSystem={sizeSystem}
              setSizeSystem={setSizeSystem}

              inStock={inStock}
              setInStock={setInStock}

              onSearch={handleApplyFilters}
              onReset={handleReset}

            />


            {/* ================================= */}
            {/* PRODUCTS */}
            {/* ================================= */}

            <div>


              {/* ================================= */}
              {/* RESULT COUNT */}
              {/* ================================= */}

              {!loading && !error && (

                <div className="mb-4 flex items-center justify-between">

                  <p className="text-sm text-gray-500">

                    Showing{" "}

                    <span className="font-semibold text-gray-900">

                      {products.length}

                    </span>{" "}

                    products

                  </p>

                </div>

              )}


              {/* ================================= */}
              {/* LOADING */}
              {/* ================================= */}

              {loading && (

                <div className="flex min-h-[350px] items-center justify-center">

                  <div className="flex items-center gap-2 text-[#e85d04]">

                    <Loader2
                      size={24}
                      className="animate-spin"
                    />

                    <span className="text-sm font-medium">
                      Loading products...
                    </span>

                  </div>

                </div>

              )}


              {/* ================================= */}
              {/* ERROR */}
              {/* ================================= */}

              {!loading && error && (

                <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center">

                  <p className="font-semibold text-red-600">
                    {error}
                  </p>

                  <button
                    onClick={fetchProducts}
                    className="mt-4 rounded-md bg-[#171717] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#e85d04]"
                  >
                    Try Again
                  </button>

                </div>

              )}


              {/* ================================= */}
              {/* EMPTY STATE */}
              {/* ================================= */}

              {!loading &&
                !error &&
                products.length === 0 && (

                  <div className="rounded-lg border border-gray-200 bg-white p-12 text-center">

                    <h3 className="text-lg font-semibold text-gray-800">
                      No products found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Try another search or change your filters.
                    </p>

                    <button
                      onClick={handleReset}
                      className="mt-5 rounded-md bg-[#171717] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#e85d04]"
                    >
                      Clear Filters
                    </button>

                  </div>

                )}


              {/* ================================= */}
              {/* PRODUCT GRID */}
              {/* ================================= */}

              {!loading &&
                !error &&
                products.length > 0 && (

                  <ProductGrid
                    products={products}
                  />

                )}

            </div>

          </div>

        </div>

      </main>


      {/* ===================================== */}
      {/* FOOTER */}
      {/* ===================================== */}

      <Footer />

    </div>
  );
};


export default ProductsPage;