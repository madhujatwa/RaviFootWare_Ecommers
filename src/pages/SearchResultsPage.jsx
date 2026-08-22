import { Search, Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import TopBar from "../components/layout/TopBar";
import Header from "../components/layout/Header";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import ProductCard from "../components/product/ProductCard";

import useSearchStore from "../store/searchStore";

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();

  const keyword = searchParams.get("q") || "";

  const {
    results,
    loading,
    error,
    searchProducts,
  } = useSearchStore();

  useEffect(() => {
    if (keyword) {
      searchProducts(keyword);
    }
  }, [keyword, searchProducts]);

  return (
    <div className="min-h-screen bg-[#fafafa]">

      <TopBar />
      <Header />
      <Navbar />

      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">

        {/* Heading */}

        <div className="mb-8">

          <div className="flex items-center gap-2">

            <Search
              size={22}
              className="text-[#e85d04]"
            />

            <h1 className="text-2xl font-extrabold text-[#171717]">
              Search Results
            </h1>

          </div>

          {keyword && (
            <p className="mt-2 text-sm text-gray-500">
              Results for{" "}
              <span className="font-semibold text-gray-800">
                "{keyword}"
              </span>
            </p>
          )}

        </div>


        {/* Loading */}

        {loading && (
          <div className="flex min-h-[300px] items-center justify-center">

            <div className="flex items-center gap-2 text-[#e85d04]">

              <Loader2
                size={22}
                className="animate-spin"
              />

              <span className="text-sm">
                Searching products...
              </span>

            </div>

          </div>
        )}


        {/* Error */}

        {!loading && error && (
          <div className="rounded-md bg-red-50 p-5 text-center">

            <p className="text-sm text-red-500">
              {error}
            </p>

          </div>
        )}


        {/* No Result */}

        {!loading &&
          !error &&
          results.length === 0 && (

            <div className="flex min-h-[300px] items-center justify-center">

              <div className="text-center">

                <Search
                  size={45}
                  strokeWidth={1.2}
                  className="mx-auto text-gray-300"
                />

                <h2 className="mt-4 text-lg font-bold text-gray-800">
                  No products found
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Try searching with another keyword.
                </p>

              </div>

            </div>
          )}


        {/* Results */}

        {!loading && results.length > 0 && (

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

            {results.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        )}

      </main>

      <Footer />

    </div>
  );
};

export default SearchResultsPage;