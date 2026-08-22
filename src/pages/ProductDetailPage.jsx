import { ChevronRight, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import TopBar from "../components/layout/TopBar";
import Header from "../components/layout/Header";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";

import productImageApi from "../api/productImageApi";

import useProductStore from "../store/productStore";
import useProductVariantStore from "../store/productVariantStore";

const ProductDetailPage = () => {
  const { productId } = useParams();

  const {
    selectedProduct,
    loading: productLoading,
    error: productError,
    fetchProductById,
  } = useProductStore();

  const {
    variants,
    loading: variantLoading,
    error: variantError,
    fetchVariantsByProduct,
    setSelectedVariant,
    selectedVariant,
  } = useProductVariantStore();

  const [images, setImages] = useState([]);
  const [imageLoading, setImageLoading] = useState(true);

  const [quantity, setQuantity] = useState(1);


  // =========================
  // PRODUCT
  // =========================

  useEffect(() => {
    if (!productId) return;

    fetchProductById(productId);
  }, [productId, fetchProductById]);


  // =========================
  // VARIANTS
  // =========================

  useEffect(() => {
    if (!productId) return;

    fetchVariantsByProduct(productId);
  }, [productId, fetchVariantsByProduct]);


  // =========================
  // IMAGES
  // =========================

  useEffect(() => {
    if (!productId) return;

    const loadImages = async () => {
      try {
        setImageLoading(true);

        const data =
          await productImageApi.getImagesByProduct(
            productId
          );

        setImages(data || []);
      } catch (error) {
        setImages([]);
      } finally {
        setImageLoading(false);
      }
    };

    loadImages();
  }, [productId]);


  // =========================
  // AUTO SELECT FIRST VARIANT
  // =========================

  useEffect(() => {
    if (
      variants.length > 0 &&
      !selectedVariant
    ) {
      setSelectedVariant(variants[0]);
    }
  }, [
    variants,
    selectedVariant,
    setSelectedVariant,
  ]);


  const handleAddToCart = () => {
    if (!selectedVariant) {
      return;
    }

    console.log("Add to cart:", {
      product: selectedProduct,
      variant: selectedVariant,
      quantity,
    });

    // Cart module next
  };


  const loading =
    productLoading ||
    variantLoading ||
    imageLoading;


  if (loading) {
    return (
      <div className="min-h-screen bg-white">

        <TopBar />
        <Header />
        <Navbar />

        <div className="flex min-h-[500px] items-center justify-center">

          <div className="flex items-center gap-2 text-[#e85d04]">

            <Loader2
              size={25}
              className="animate-spin"
            />

            <span className="text-sm font-medium">
              Loading product...
            </span>

          </div>

        </div>

        <Footer />

      </div>
    );
  }


  if (productError) {
    return (
      <div className="min-h-screen bg-white">

        <TopBar />
        <Header />
        <Navbar />

        <div className="flex min-h-[500px] items-center justify-center">

          <div className="text-center">

            <h2 className="text-xl font-bold text-gray-900">
              Unable to load product
            </h2>

            <p className="mt-2 text-sm text-red-500">
              {productError}
            </p>

            <Link
              to="/products"
              className="mt-5 inline-block rounded-md bg-[#171717] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e85d04]"
            >
              Back To Products
            </Link>

          </div>

        </div>

        <Footer />

      </div>
    );
  }


  if (!selectedProduct) {
    return null;
  }


  return (
    <div className="min-h-screen bg-[#fafafa]">

      <TopBar />

      <Header />

      <Navbar />


      <main>

        {/* Breadcrumb */}

        <div className="border-b border-gray-200 bg-white">

          <div className="mx-auto flex max-w-[1200px] items-center gap-2 px-4 py-4 text-xs text-gray-500 sm:px-6">

            <Link
              to="/"
              className="hover:text-[#e85d04]"
            >
              Home
            </Link>

            <ChevronRight size={14} />

            <Link
              to="/products"
              className="hover:text-[#e85d04]"
            >
              Products
            </Link>

            <ChevronRight size={14} />

            <span className="max-w-[200px] truncate font-medium text-gray-800">
              {selectedProduct.name}
            </span>

          </div>

        </div>


        {/* Product */}

        <section className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-12">

          <div className="grid gap-8 rounded-lg bg-white p-5 lg:grid-cols-2 lg:p-8">

            {/* Gallery */}

            <div>
              <ProductGallery
                images={images}
              />
            </div>


            {/* Info */}

            <ProductInfo
              product={selectedProduct}
              selectedVariant={selectedVariant}
              quantity={quantity}
              setQuantity={setQuantity}
              onAddToCart={handleAddToCart}
            />

          </div>

        </section>


        {/* Variant error */}

        {variantError && (
          <div className="mx-auto max-w-[1200px] px-4 pb-8 sm:px-6">

            <p className="text-sm text-red-500">
              {variantError}
            </p>

          </div>
        )}

      </main>


      <Footer />

    </div>
  );
};

export default ProductDetailPage;