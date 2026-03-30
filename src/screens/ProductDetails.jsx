import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShoppingCart, Star, Truck, RotateCcw, Shield } from "lucide-react";

const ProductDetails = () => {
  const { id } = useParams();
  const [singleProduct, setSingleProduct] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageZoom, setImageZoom] = useState(false);

  useEffect(() => {
    if (id) {
      setLoading(true);
      setError(null);
      (async () => {
        try {
          const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
          setSingleProduct(res.data);
        } catch (err) {
          setError("Failed to load product. Please try again.");
          console.log("error in api", err);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [id]);

  const handleQuantityChange = (change) => {
    setQuantity(Math.max(1, quantity + change));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#0B2E33' }}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 rounded-full animate-spin" style={{ borderColor: '#B8E3E9', borderTopColor: 'transparent' }}></div>
          <p className="text-white text-lg font-semibold">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#0B2E33' }}>
        <div className="rounded-lg p-6 text-center max-w-md border-2" style={{ backgroundColor: 'rgba(220, 38, 38, 0.1)', borderColor: '#dc2626', color: '#fca5a5' }}>
          <p className="font-semibold text-lg">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8" style={{ backgroundColor: '#0B2E33' }}>
      <div className="max-w-6xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="mb-8 text-sm" style={{ color: '#93B1B5' }}>
          <span className="hover:text-white cursor-pointer transition">Store</span>
          <span className="mx-2">/</span>
          <span style={{ color: '#B8E3E9' }}>{singleProduct.category}</span>
          <span className="mx-2">/</span>
          <span className="text-white font-semibold truncate max-w-xs inline-block">
            {singleProduct.title?.substring(0, 30)}...
          </span>
        </div>

        {/* Main Content */}
        <div className="rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-12 grid lg:grid-cols-2 gap-8 lg:gap-12" style={{ backgroundColor: '#0B2E33', border: '1px solid #4F7C82' }}>
          
          {/* LEFT - IMAGE */}
          <div className="flex flex-col gap-6">
            
            {/* Image Container */}
            <div
              className="relative rounded-xl overflow-hidden cursor-zoom-in group transition-all duration-300"
              onClick={() => setImageZoom(!imageZoom)}
              onMouseMove={(e) => {
                if (!imageZoom) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                e.currentTarget.style.transformOrigin = `${x}% ${y}%`;
              }}
              style={{
                backgroundColor: '#4F7C82',
                border: imageZoom ? '2px solid #B8E3E9' : 'none'
              }}
            >
              <img
                src={singleProduct.image}
                alt={singleProduct.title}
                className={`w-full h-full object-contain p-8 transition-transform duration-300 group-hover:scale-105 ${
                  imageZoom ? 'scale-150' : 'scale-100'
                }`}
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'linear-gradient(to top, rgba(11, 46, 51, 0.3), transparent)' }}></div>
            </div>
            
            <p className="text-center text-sm" style={{ color: '#93B1B5' }}>
              {imageZoom ? "Click to zoom out" : "Click image to zoom"}
            </p>

            {/* Rating Card */}
            <div className="flex items-center gap-4 p-4 rounded-lg" style={{ backgroundColor: 'rgba(79, 124, 130, 0.2)', border: '1px solid #4F7C82' }}>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      style={{
                        color: i < Math.round(singleProduct.rating?.rate) ? '#B8E3E9' : '#4F7C82',
                        fill: i < Math.round(singleProduct.rating?.rate) ? '#B8E3E9' : 'transparent'
                      }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <p className="font-bold text-white text-lg">
                  {singleProduct.rating?.rate}
                </p>
                <p className="text-sm" style={{ color: '#93B1B5' }}>
                  {singleProduct.rating?.count} customer reviews
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT - DETAILS */}
          <div className="flex flex-col gap-6">
            
            {/* Category Badge */}
            <div className="inline-block w-fit">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider capitalize" style={{ color: '#B8E3E9', backgroundColor: 'rgba(79, 124, 130, 0.3)' }}>
                {singleProduct.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              {singleProduct.title}
            </h1>

            {/* Description */}
            <p className="text-lg leading-relaxed" style={{ color: '#D1D5DB' }}>
              {singleProduct.description}
            </p>

            {/* Price Section */}
            <div className="py-6" style={{ borderTop: '1px solid #4F7C82', borderBottom: '1px solid #4F7C82' }}>
              <div className="flex items-baseline gap-4 mb-4">
                <h2 className="text-5xl font-bold text-transparent" style={{ background: 'linear-gradient(to right, #B8E3E9, #4F7C82)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  ${singleProduct.price?.toFixed(2)}
                </h2>
                <span className="text-sm" style={{ color: '#93B1B5' }}>
                  In stock • Ships in 2-3 days
                </span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="font-semibold" style={{ color: '#B8E3E9' }}>Quantity:</span>
              <div className="flex items-center rounded-lg" style={{ backgroundColor: 'rgba(79, 124, 130, 0.2)', border: '1px solid #4F7C82' }}>
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="px-4 py-2 text-white hover:opacity-70 transition text-lg font-bold"
                >
                  −
                </button>
                <span className="px-6 py-2 text-white font-bold text-lg" style={{ borderLeft: '1px solid #4F7C82', borderRight: '1px solid #4F7C82' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="px-4 py-2 text-white hover:opacity-70 transition text-lg font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total Price */}
            <div className="text-2xl font-bold text-white">
              Total: <span style={{ color: '#B8E3E9' }}>${(singleProduct.price * quantity)?.toFixed(2)}</span>
            </div>

            {/* Add to Cart Button */}
            <button
              className="relative w-full py-4 px-6 rounded-lg font-bold text-lg uppercase tracking-wider transition-all duration-300 overflow-hidden text-white flex items-center justify-center gap-3"
              style={{ background: 'linear-gradient(to right, #4F7C82, #93B1B5)' }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 15px 40px rgba(79, 124, 130, 0.4)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              <ShoppingCart size={24} />
              Add {quantity > 1 ? `${quantity} items` : 'to Cart'}
            </button>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6" style={{ borderTop: '1px solid #4F7C82' }}>
              
              <div className="rounded-lg p-4" style={{ backgroundColor: 'rgba(79, 124, 130, 0.1)', border: '1px solid #4F7C82' }}>
                <div className="flex items-center gap-3 mb-2">
                  <Truck size={20} style={{ color: '#B8E3E9' }} />
                  <p className="text-sm" style={{ color: '#93B1B5' }}>Shipping</p>
                </div>
                <p className="text-white font-semibold text-sm">Free for orders over $50</p>
              </div>

              <div className="rounded-lg p-4" style={{ backgroundColor: 'rgba(79, 124, 130, 0.1)', border: '1px solid #4F7C82' }}>
                <div className="flex items-center gap-3 mb-2">
                  <RotateCcw size={20} style={{ color: '#B8E3E9' }} />
                  <p className="text-sm" style={{ color: '#93B1B5' }}>Returns</p>
                </div>
                <p className="text-white font-semibold text-sm">30-day guarantee</p>
              </div>

              <div className="rounded-lg p-4" style={{ backgroundColor: 'rgba(79, 124, 130, 0.1)', border: '1px solid #4F7C82' }}>
                <div className="flex items-center gap-3 mb-2">
                  <Shield size={20} style={{ color: '#B8E3E9' }} />
                  <p className="text-sm" style={{ color: '#93B1B5' }}>Secure</p>
                </div>
                <p className="text-white font-semibold text-sm">SSL Encrypted</p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;