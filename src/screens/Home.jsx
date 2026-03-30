import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { Loader } from "lucide-react";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
      } catch (error) {
        setError("Failed to load products");
        console.log("error in api", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // 🔄 Loading UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B2E33]">
        <div className="flex flex-col items-center gap-4">
          <Loader size={48} className="animate-spin text-[#B8E3E9]" />
          <p className="text-white text-lg font-semibold">
            Loading products...
          </p>
        </div>
      </div>
    );
  }

  // ❌ Error UI
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#0B2E33]">
        <div className="rounded-lg p-8 text-center max-w-md border-2 bg-red-500/10 border-red-500 text-red-300">
          <p className="font-semibold text-lg">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B2E33]">
      
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">
            Our Collection
          </h1>
          <p className="text-[#93B1B5] text-lg">
            Discover {products.length} amazing products
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((elem) => (
              <ProductCard key={elem.id} product={elem} />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;