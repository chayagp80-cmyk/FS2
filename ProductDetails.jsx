
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        setProduct(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [id])

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItem = cart.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: quantity
      })
    }
    
    localStorage.setItem('cart', JSON.stringify(cart))
    alert('Added to cart!')
    navigate('/cart')
  }

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <p className='text-2xl text-gray-600'>Loading...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <p className='text-2xl text-gray-600'>Product not found</p>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <div className='bg-blue-600 text-white p-4 shadow-lg'>
        <div className='max-w-7xl mx-auto flex justify-between items-center'>
          <button onClick={() => navigate('/')} className='text-2xl font-bold hover:opacity-80'>
            ← DeepaVastra
          </button>
          <button onClick={() => navigate('/cart')} className='bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100'>
            🛒 Cart
          </button>
        </div>
      </div>

      <div className='max-w-7xl mx-auto p-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-lg shadow p-8'>
          {/* Product Image */}
          <div className='flex items-center justify-center bg-gray-100 rounded-lg p-8'>
            <img src={product.image} alt={product.title} className='h-80 object-contain' />
          </div>

          {/* Product Info */}
          <div className='space-y-6'>
            <div>
              <h1 className='text-3xl font-bold text-gray-800 mb-2'>{product.title}</h1>
              <div className='flex items-center gap-3'>
                <span className='text-yellow-500 text-xl'>⭐ {product.rating?.rate || 4.5}</span>
                <span className='text-gray-600'>({product.rating?.count || 100} reviews)</span>
              </div>
            </div>

            <div className='bg-blue-50 border-l-4 border-blue-600 p-4 rounded'>
              <p className='text-gray-800 leading-relaxed'>{product.description}</p>
            </div>

            <div className='space-y-2'>
              <p className='text-sm text-gray-600'>Category: <span className='font-semibold text-gray-800'>{product.category}</span></p>
            </div>

            <div className='border-y-2 py-4'>
              <p className='text-4xl font-bold text-blue-600'>
                ₹{(product.price * 80).toFixed(0)}
              </p>
              <p className='text-sm text-green-600 mt-2'>✓ Free Delivery</p>
              <p className='text-sm text-green-600'>✓ Authentic Product</p>
            </div>

            <div className='space-y-4'>
              <div>
                <label className='block text-gray-700 font-semibold mb-2'>Quantity:</label>
                <div className='flex items-center gap-4'>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className='bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400 text-xl font-bold'
                  >
                    −
                  </button>
                  <input
                    type='number'
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className='border-2 border-gray-300 rounded-lg px-4 py-2 w-16 text-center text-lg'
                    min='1'
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className='bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400 text-xl font-bold'
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={addToCart}
                className='w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 text-lg'
              >
                🛒 Add to Cart
              </button>

              <button
                onClick={() => navigate('/')}
                className='w-full bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-300'
              >
                Continue Shopping
              </button>
            </div>

            <div className='bg-yellow-50 border border-yellow-200 p-4 rounded-lg'>
              <p className='text-sm text-gray-700'>
                <strong>Return Policy:</strong> 30 days return for unused products. Cash on delivery available.
              </p>
            </div>
          </div>
        </div>

        {/* More Details */}
        <div className='mt-8 bg-white rounded-lg shadow p-8'>
          <h2 className='text-2xl font-bold text-gray-800 mb-4'>Product Details</h2>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-6 text-center'>
            <div className='p-4 bg-blue-50 rounded-lg'>
              <p className='text-2xl font-bold text-blue-600'>📦</p>
              <p className='text-sm text-gray-600 mt-2'>In Stock</p>
            </div>
            <div className='p-4 bg-green-50 rounded-lg'>
              <p className='text-2xl font-bold text-green-600'>🚚</p>
              <p className='text-sm text-gray-600 mt-2'>Free Delivery</p>
            </div>
            <div className='p-4 bg-orange-50 rounded-lg'>
              <p className='text-2xl font-bold text-orange-600'>↩️</p>
              <p className='text-sm text-gray-600 mt-2'>30 Days Return</p>
            </div>
            <div className='p-4 bg-purple-50 rounded-lg'>
              <p className='text-2xl font-bold text-purple-600'>🔒</p>
              <p className='text-sm text-gray-600 mt-2'>Secure Payment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
