
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import ProductDetails from './pages/ProductDetails'
import Checkout from './pages/Checkout'
import Auth from './pages/Auth'
import Exchange from './pages/Exchange'
import OrderDetails from './pages/OrderDetails'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product/:id' element={<ProductDetails />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/auth' element={<Auth />} />
        <Route path='/exchange' element={<Exchange />} />
        <Route path='/order-details' element={<OrderDetails />} />
      </Routes>
    </BrowserRouter>
  )
}
