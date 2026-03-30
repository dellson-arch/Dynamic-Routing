import React, { useContext } from 'react'
import { CartStore } from '../context/SideContext'
import ProductCard from '../components/ProductCard'
import { ShoppingCart, Trash2, ArrowRight } from 'lucide-react'

const Cart = () => {
    let { cartItems } = useContext(CartStore)

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)
    }

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#0B2E33' }}>
                <div className="text-center max-w-md">
                    <div className="mb-6 inline-block p-6 rounded-full" style={{ backgroundColor: 'rgba(79, 124, 130, 0.2)', border: '2px solid #4F7C82' }}>
                        <ShoppingCart size={48} style={{ color: '#B8E3E9' }} />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-3">Your cart is empty</h1>
                    <p className="mb-6" style={{ color: '#93B1B5' }}>
                        Looks like you haven't added any items yet. Start shopping to add products to your cart!
                    </p>
                    <a
                        href="/"
                        className="inline-block px-8 py-3 rounded-lg font-bold text-white uppercase tracking-wider transition-all duration-300"
                        style={{ background: 'linear-gradient(to right, #4F7C82, #93B1B5)' }}
                        onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 15px 40px rgba(79, 124, 130, 0.4)'}
                        onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                    >
                        Continue Shopping <ArrowRight className="inline ml-2" size={20} />
                    </a>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen p-4 sm:p-6 lg:p-8" style={{ backgroundColor: '#0B2E33' }}>
            <div className="max-w-7xl mx-auto">
                
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <ShoppingCart size={32} style={{ color: '#B8E3E9' }} />
                        <h1 className="text-4xl font-bold text-white">Shopping Cart</h1>
                    </div>
                    <p style={{ color: '#93B1B5' }}>
                        You have <span className="font-bold text-white">{cartItems.length}</span> item{cartItems.length !== 1 ? 's' : ''} in your cart
                    </p>
                </div>

                {/* Main Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                    
                    {/* Products Column */}
                    <div className="lg:col-span-2">
                        <div className="rounded-xl p-6" style={{ backgroundColor: 'rgba(79, 124, 130, 0.1)', border: '1px solid #4F7C82' }}>
                            <h2 className="text-xl font-bold text-white mb-6">Order Details</h2>
                            
                            {/* Products Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {cartItems.map((elem) => {
                                    return <ProductCard key={elem.id} product={elem} />;
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 rounded-xl p-6" style={{ backgroundColor: 'rgba(79, 124, 130, 0.15)', border: '2px solid #4F7C82' }}>
                            <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

                            {/* Summary Items */}
                            <div className="space-y-4 mb-6">
                                
                                <div className="flex justify-between items-center pb-4" style={{ borderBottom: '1px solid #4F7C82' }}>
                                    <span style={{ color: '#93B1B5' }}>Total</span>
                                    <span className="text-2xl font-bold text-transparent" style={{ background: 'linear-gradient(to right, #B8E3E9, #4F7C82)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                        ${calculateTotal()}
                                    </span>
                                </div>

                            </div>

                            {/* Checkout Button */}
                            <button
                                className="w-full py-4 px-6 rounded-lg font-bold text-lg uppercase tracking-wider transition-all duration-300 text-white flex items-center justify-center gap-2 mb-4"
                                style={{ background: 'linear-gradient(to right, #4F7C82, #93B1B5)' }}
                                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 15px 40px rgba(79, 124, 130, 0.4)'}
                                onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                            >
                                Proceed to Checkout
                                <ArrowRight size={20} />
                            </button>

                            {/* Continue Shopping */}
                            <a
                                href="/"
                                className="block text-center py-3 px-6 rounded-lg font-semibold text-white transition-all duration-300"
                                style={{ backgroundColor: 'rgba(79, 124, 130, 0.2)', border: '1px solid #4F7C82', color: '#B8E3E9' }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(79, 124, 130, 0.3)'
                                    e.currentTarget.style.borderColor = '#B8E3E9'
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(79, 124, 130, 0.2)'
                                    e.currentTarget.style.borderColor = '#4F7C82'
                                }}
                            >
                                Continue Shopping
                            </a>

                            {/* Security Badge */}
                            <div className="mt-6 p-4 rounded-lg text-center text-sm" style={{ backgroundColor: 'rgba(79, 124, 130, 0.1)', border: '1px solid #4F7C82', color: '#93B1B5' }}>
                                <p className="mb-1">🔒 Secure Checkout</p>
                                <p className="text-xs">Your payment info is encrypted and safe</p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Cart