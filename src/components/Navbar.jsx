import { NavLink } from 'react-router'
import { ShoppingCart, LogIn } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 text-white shadow-2xl border-b" style={{ backgroundColor: '#0B2E33', borderColor: '#4F7C82' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo/Brand */}
          <div className="flex-shrink-0 group cursor-pointer">
            <div className="relative">
              <h1 className="text-3xl font-bold" style={{ background: 'linear-gradient(to right, #B8E3E9, #4F7C82)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                MyStore
              </h1>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ background: 'linear-gradient(to right, #B8E3E9, #4F7C82)' }}></div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            <NavLink
              className={({ isActive }) =>
                `relative px-4 py-2 font-semibold transition-all duration-300 flex items-center gap-2 group ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`
              }
              to="/"
            >
              <span className="relative z-10">Home</span>
              <div className={`absolute bottom-1 left-0 h-0.5 transition-all duration-300`} style={{ background: 'linear-gradient(to right, #B8E3E9, #4F7C82)', width: 'var(--nav-width, 0%)' }}
              />
              <style jsx>{`
                a[href="/"] { --nav-width: 0%; }
                a[href="/"]:hover { --nav-width: 100%; }
                a[href="/"][aria-current="page"] { --nav-width: 100%; }
              `}</style>
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                `relative px-4 py-2 font-semibold transition-all duration-300 flex items-center gap-2 group ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`
              }
              to="/cart"
            >
              <ShoppingCart size={20} className="group-hover:scale-110 transition-transform duration-300" />
              <span className="relative z-10">Cart</span>
              <div className={`absolute bottom-1 left-0 h-0.5 transition-all duration-300`} style={{ background: 'linear-gradient(to right, #B8E3E9, #4F7C82)', width: 'var(--nav-width-cart, 0%)' }}
              />
              <style jsx>{`
                a[href="/cart"] { --nav-width-cart: 0%; }
                a[href="/cart"]:hover { --nav-width-cart: 100%; }
                a[href="/cart"][aria-current="page"] { --nav-width-cart: 100%; }
              `}</style>
            </NavLink>

            {/* Divider */}
            <div className="w-px h-6 mx-2" style={{ background: `linear-gradient(to bottom, transparent, #4F7C82, transparent)` }}></div>

            {/* Login Button */}
            <button className="relative ml-2 group px-6 py-2.5 font-semibold rounded-lg flex items-center gap-2 transition-all duration-300 overflow-hidden">
              {/* Background gradient layer */}
              <div className="absolute inset-0" style={{ background: `linear-gradient(to right, #4F7C82, #93B1B5)` }}></div>
              
              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
              </div>
              
              {/* Content */}
              <span className="relative z-10 flex items-center gap-2 text-white">
                <LogIn size={20} className="group-hover:animate-bounce" />
                Login
              </span>
              
              {/* Border glow effect */}
              <div className="absolute inset-0 border border-transparent group-hover:border-cyan-300/50 rounded-lg transition-all duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Animated underline */}
      <div className="absolute bottom-0 left-0 w-full h-px" style={{ background: `linear-gradient(to right, transparent, #4F7C82, transparent)` }}></div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </nav>
  )
}

export default Navbar