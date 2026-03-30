import React, { useContext } from 'react'
import { useNavigate } from 'react-router'
import { CartStore } from '../context/SideContext'
import { ShoppingCart, Plus, Minus, Star } from 'lucide-react'

const ProductCard = ({ product }) => {
    const navigate = useNavigate()

    let {setCartItems , cartItems} = useContext(CartStore)

    let handleAddToCart = ()=>{
        setCartItems((prev)=> [...prev , {...product , quantity:1}])
        alert("item added to cart")
    }

    let IsinCart = cartItems.find((elem)=> elem.id === product.id)

    const IncreaseQuantiy = ()=>{
         setCartItems((prev)=> (
            prev.map((item)=>{
                return item.id === product.id ? {...item , quantity : item.quantity + 1} : item
            })
         ))
    }

   const DecreaseQuantity = () => {
   setCartItems(prev =>
    prev
      .map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0) // remove if 0
  )
}

  return (
    <div className="rounded-xl p-5 w-64 flex flex-col group hover:shadow-2xl transition-all duration-300 overflow-hidden" style={{ backgroundColor: '#0B2E33', borderColor: '#4F7C82', borderWidth: '1px' }}>
      
      {/* Image Container */}
      <div className="relative mb-4 overflow-hidden rounded-lg p-3" style={{ backgroundColor: '#4F7C82' }}>
        <img
          onClick={()=> navigate(`/product/${product.id}`)}
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-contain rounded-lg p-3 cursor-pointer group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" style={{ background: 'linear-gradient(to top, rgba(11, 46, 51, 0.4), transparent)' }}></div>
      </div>

      {/* Category Badge */}
      <div className="inline-block mb-3">
        <span className="text-xs font-semibold rounded-full px-3 py-1 capitalize" style={{ color: '#B8E3E9', backgroundColor: 'rgba(79, 124, 130, 0.3)' }}>
          {product.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-base font-bold text-white mb-2 line-clamp-2 transition-colors" style={{ color: 'white' }} onMouseEnter={(e) => e.target.style.color = '#B8E3E9'} onMouseLeave={(e) => e.target.style.color = 'white'}>
        {product.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-300 mb-2 line-clamp-3">
        {product.description}
      </p>

      {/* More Link */}
      <button
        onClick={()=> navigate(`/product/${product.id}`)}
        className="text-xs mb-3 cursor-pointer font-semibold transition-colors"
        style={{ color: '#B8E3E9' }}
      >
        View Details →
      </button>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-4 pb-4" style={{ borderColor: '#4F7C82', borderBottomWidth: '1px' }}>
        <div className="flex items-center gap-1">
          <Star size={16} style={{ color: '#B8E3E9', fill: '#B8E3E9' }} />
          <span className="text-sm font-semibold text-white">{product.rating.rate}</span>
        </div>
        <span className="text-xs text-gray-400">
          ({product.rating.count} reviews)
        </span>
      </div>

      {/* Footer with Price and Actions */}
      <div className="mt-auto flex justify-between items-center">
        {/* Price */}
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-transparent" style={{ background: 'linear-gradient(to right, #B8E3E9, #4F7C82)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ${product.price.toFixed(2)}
          </span>
        </div>

        {/* Add to Cart / Quantity Controls */}
        {IsinCart ? (
          <div className="flex gap-2 items-center rounded-lg p-2" style={{ backgroundColor: 'rgba(79, 124, 130, 0.2)', borderColor: '#4F7C82', borderWidth: '1px' }}>
            <button
              onClick={DecreaseQuantity}
              className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors duration-200 hover:scale-110 transform"
            >
              <Minus size={16} />
            </button>
            <p className="text-white font-bold w-8 text-center">
              {IsinCart.quantity}
            </p>
            <button
              onClick={IncreaseQuantiy}
              className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded transition-colors duration-200 hover:scale-110 transform"
            >
              <Plus size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={handleAddToCart}
            className="text-white px-4 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all duration-300 hover:shadow-lg group/btn"
            style={{ background: `linear-gradient(to right, #4F7C82, #93B1B5)`, boxShadow: 'var(--shadow-blue)' }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 10px 25px rgba(79, 124, 130, 0.4)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
          >
            <ShoppingCart size={18} className="group-hover/btn:animate-bounce" />
            <span className="hidden sm:inline">Add</span>
          </button>
        )}
      </div>
    </div>
  )
}

export default ProductCard