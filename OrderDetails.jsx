import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function OrderDetails() {
  const [order, setOrder] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Mock order data - in real app, fetch from API
    const mockOrder = {
      id: 'ORD-2026-001',
      date: '2026-01-22',
      status: 'Processing',
      items: [
        { id: 1, title: 'Product 1', price: 29.99, quantity: 2 },
        { id: 2, title: 'Product 2', price: 49.99, quantity: 1 }
      ],
      total: 109.97,
      shipping: 5.99,
      tax: 8.80,
      customer: {
        name: 'John Doe',
        email: 'john@example.com',
        address: '123 Main St, City, State 12345'
      }
    }
    setOrder(mockOrder)
  }, [])

  if (!order) return <div className='min-h-screen flex items-center justify-center'>Loading...</div>

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <div className='bg-blue-600 text-white p-4 shadow-lg'>
        <div className='max-w-7xl mx-auto flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>DeepaVastra</h1>
          <div className='flex gap-4'>
            <button onClick={() => navigate('/')} className='bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100'>
              🏠 Home
            </button>
            <button onClick={() => navigate('/cart')} className='bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100'>
              🛒 Cart
            </button>
          </div>
        </div>
      </div>

      <div className='max-w-4xl mx-auto p-6'>
        <div className='bg-white rounded-lg shadow-md p-6 mb-6'>
          <h2 className='text-2xl font-bold mb-4'>Order Details</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div>
              <h3 className='text-lg font-semibold mb-2'>Order Information</h3>
              <p><strong>Order ID:</strong> {order.id}</p>
              <p><strong>Date:</strong> {order.date}</p>
              <p><strong>Status:</strong> <span className='text-green-600 font-semibold'>{order.status}</span></p>
            </div>
            <div>
              <h3 className='text-lg font-semibold mb-2'>Customer Information</h3>
              <p><strong>Name:</strong> {order.customer.name}</p>
              <p><strong>Email:</strong> {order.customer.email}</p>
              <p><strong>Address:</strong> {order.customer.address}</p>
            </div>
          </div>
        </div>

        <div className='bg-white rounded-lg shadow-md p-6 mb-6'>
          <h3 className='text-lg font-semibold mb-4'>Order Items</h3>
          <div className='space-y-4'>
            {order.items.map(item => (
              <div key={item.id} className='flex justify-between items-center border-b pb-4'>
                <div>
                  <h4 className='font-semibold'>{item.title}</h4>
                  <p className='text-gray-600'>Quantity: {item.quantity}</p>
                </div>
                <span className='font-bold'>₹{(item.price * item.quantity * 80).toFixed(0)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className='bg-white rounded-lg shadow-md p-6'>
          <h3 className='text-lg font-semibold mb-4'>Order Summary</h3>
          <div className='space-y-2'>
            <div className='flex justify-between'>
              <span>Subtotal:</span>
              <span>₹{(order.total * 80).toFixed(0)}</span>
            </div>
            <div className='flex justify-between'>
              <span>Shipping:</span>
              <span>₹{(order.shipping * 80).toFixed(0)}</span>
            </div>
            <div className='flex justify-between'>
              <span>Tax:</span>
              <span>₹{(order.tax * 80).toFixed(0)}</span>
            </div>
            <div className='flex justify-between font-bold text-lg border-t pt-2'>
              <span>Total:</span>
              <span>₹{((order.total + order.shipping + order.tax) * 80).toFixed(0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}