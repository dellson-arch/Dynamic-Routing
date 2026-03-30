import { Route, Routes } from "react-router"
import Home from "../screens/Home"
import Cart from "../screens/Cart"
import ProductDetails from "../screens/ProductDetails"

const AppRoutes = () => {
  return (
     <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetails/>}/>
     </Routes>
  )
}

export default AppRoutes
