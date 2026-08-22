import TopBar from "../components/layout/TopBar";
import Header from "../components/layout/Header";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import HeroBanner from "../components/home/HeroBanner";
import FeatureStrip from "../components/home/FeatureStrip";
import CategorySection from "../components/home/CategorySection";
import ProductSection from "../components/home/ProductSection";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">

      <TopBar />

      <Header />

      <Navbar />

      <main>

        {/* Hero */}
        <div className="px-4 py-3 sm:px-6 lg:px-0">
          <HeroBanner />
        </div>

        <FeatureStrip />

        <CategorySection />

        <ProductSection />

      </main>

      <Footer />

    </div>
  );
};

export default Home;