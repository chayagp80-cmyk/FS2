
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Card } from "@/components/ui/card"
import { ShineBorder } from "@/components/ui/shine-border"

export default function Home() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const navigate = useNavigate()

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
  }, [])

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products)
    } else {
      setFilteredProducts(products.filter(p => p.category === selectedCategory))
    }
  }, [selectedCategory, products])

  const categories = ['all', 'electronics', 'jewelery', "men's clothing", "women's clothing"]

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <div className='bg-blue-600 text-white p-4 shadow-lg'>
        <div className='max-w-7xl mx-auto flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>DeepaVastra</h1>
          <div className='flex gap-4'>
            <button onClick={() => navigate('/cart')} className='bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100'>
              🛒 Cart
            </button>
            <button onClick={() => navigate('/auth')} className='bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100'>
              👤 Account
            </button>
          </div>
        </div>
      </div>

      {/* Banner */}
      <Card className="relative w-full overflow-hidden bg-gradient-to-r from-blue-500 to-blue-700 text-white p-8 text-center">
        <ShineBorder shineColor={["#ede3e3", "#333333", "#3a1313"]} />
        <div>
          <h2 className='text-3xl font-bold mb-2 text-white'>Welcome to DeepaVastra</h2>
          <p className='text-lg text-white'>Discover amazing products at great prices</p>
        </div>
      </Card>

      {/* Category Filter */}
      <div className='max-w-7xl mx-auto p-6'>
        <h3 className='text-xl font-bold mb-4'>Categories</h3>
        <div className='flex flex-wrap gap-3 mb-8'>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <h3 className='text-xl font-bold mb-4'>Products</h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {filteredProducts.map(p => (
            <div
              key={p.id}
              onClick={() => navigate(`/product/${p.id}`)}
              className='bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer overflow-hidden'
            >
              <div className='h-48 bg-gray-100 flex items-center justify-center overflow-hidden'>
                <img src={p.image} alt={p.title} className='h-full w-full object-contain p-4' />
              </div>
              <div className='p-4'>
                <h2 className='font-semibold text-gray-800 line-clamp-2 mb-2'>{p.title}</h2>
                <p className='text-gray-600 text-sm mb-3 line-clamp-2'>{p.description}</p>
                <div className='flex justify-between items-center'>
                  <span className='text-xl font-bold text-blue-600'>₹{(p.price * 80).toFixed(0)}</span>
                  <span className='text-yellow-500'>⭐ {p.rating?.rate || 4.5}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
