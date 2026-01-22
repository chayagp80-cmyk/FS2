
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
  const [cart, setCart] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]')
    setCart(savedCart)
  }, [])

  const removeFromCart = (id) => {
    const updated = cart.filter(item => item.id !== id)
    setCart(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return
    const updated = cart.map(item =>
      item.id === id ? { ...item, quantity } : item
    )
    setCart(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <div className='bg-blue-600 text-white p-4 shadow-lg'>
        <div className='max-w-7xl mx-auto flex justify-between items-center'>
          <button onClick={() => navigate('/')} className='text-2xl font-bold hover:opacity-80'>
            ← DeepaVastra
          </button>
          <h1 className='text-2xl font-bold'>Shopping Cart</h1>
        </div>
      </div>

      <div className='max-w-7xl mx-auto p-6'>
        {cart.length === 0 ? (
          <div className='bg-white rounded-lg shadow p-12 text-center'>
            <p className='text-2xl text-gray-600 mb-4'>Your cart is empty</p>
            <button
              onClick={() => navigate('/')}
              className='bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700'
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
            {/* Cart Items */}
            <div className='lg:col-span-2'>
              <div className='bg-white rounded-lg shadow'>
                {cart.map(item => (
                  <div key={item.id} className='flex items-center gap-4 p-4 border-b hover:bg-gray-50'>
                    <img src={item.image} alt={item.title} className='w-24 h-24 object-contain' />
                    <div className='flex-1'>
                      <h3 className='font-semibold text-gray-800 line-clamp-2'>{item.title}</h3>
                      <p className='text-blue-600 font-bold text-lg'>₹{(item.price * 80).toFixed(0)}</p>
                    </div>
                    <div className='flex items-center gap-2'>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className='bg-gray-200 px-3 py-1 rounded hover:bg-gray-300'
                      >
                        −
                      </button>
                      <span className='px-4 py-1 border rounded'>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className='bg-gray-200 px-3 py-1 rounded hover:bg-gray-300'
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className='text-red-600 hover:text-red-800 font-semibold'
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className='bg-white rounded-lg shadow p-6 h-fit'>
              <h3 className='text-xl font-bold text-gray-800 mb-4'>Order Summary</h3>
              <div className='space-y-3 mb-6 pb-6 border-b'>
                <div className='flex justify-between text-gray-600'>
                  <span>Subtotal:</span>
                  <span>₹{(total * 80).toFixed(0)}</span>
                </div>
                <div className='flex justify-between text-gray-600'>
                  <span>Shipping:</span>
                  <span className='text-green-600'>FREE</span>
                </div>
                <div className='flex justify-between text-gray-600'>
                  <span>Tax (18%):</span>
                  <span>₹{(total * 80 * 0.18).toFixed(0)}</span>
                </div>
              </div>
              <div className='flex justify-between text-xl font-bold text-blue-600 mb-6'>
                <span>Total:</span>
                <span>₹{(total * 80 * 1.18).toFixed(0)}</span>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className='w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700'
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
