import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Exchange() {
  const [formData, setFormData] = useState({
    orderNumber: '',
    productName: '',
    reason: '',
    description: '',
    email: '',
    phone: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      navigate('/')
    }, 2000)
  }

  const reasons = [
    'Defective Product',
    'Not as Described',
    'Size/Fit Issue',
    'Color Mismatch',
    'Damaged Packaging',
    'Missing Parts',
    'Other'
  ]

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <div className='bg-blue-600 text-white p-4 shadow-lg'>
        <div className='max-w-6xl mx-auto flex justify-between items-center'>
          <button onClick={() => navigate('/')} className='text-2xl font-bold hover:opacity-80'>
            ← DeepaVastra
          </button>
          <h1 className='text-2xl font-bold'>Product Exchange</h1>
        </div>
      </div>

      {submitted && (
        <div className='bg-green-100 border border-green-400 text-green-700 px-4 py-4 m-4 rounded-lg text-center'>
          <p className='font-bold text-lg'>✓ Exchange request submitted successfully!</p>
          <p className='text-sm mt-1'>We'll review your request and contact you shortly.</p>
        </div>
      )}

      <div className='max-w-4xl mx-auto p-6'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Form */}
          <div className='lg:col-span-2 bg-white rounded-lg shadow p-8'>
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div>
                <label className='block text-gray-700 font-semibold mb-2'>Order Number *</label>
                <input
                  type='text'
                  name='orderNumber'
                  placeholder='Enter your order number'
                  value={formData.orderNumber}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                  required
                />
              </div>

              <div>
                <label className='block text-gray-700 font-semibold mb-2'>Product Name *</label>
                <input
                  type='text'
                  name='productName'
                  placeholder='Enter the product name'
                  value={formData.productName}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                  required
                />
              </div>

              <div>
                <label className='block text-gray-700 font-semibold mb-2'>Reason for Exchange *</label>
                <select
                  name='reason'
                  value={formData.reason}
                  onChange={handleChange}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                  required
                >
                  <option value=''>Select a reason</option>
                  {reasons.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className='block text-gray-700 font-semibold mb-2'>Detailed Description *</label>
                <textarea
                  name='description'
                  placeholder='Please describe the issue in detail...'
                  value={formData.description}
                  onChange={handleChange}
                  rows='5'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                  required
                ></textarea>
              </div>

              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='block text-gray-700 font-semibold mb-2'>Email *</label>
                  <input
                    type='email'
                    name='email'
                    placeholder='your@email.com'
                    value={formData.email}
                    onChange={handleChange}
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                    required
                  />
                </div>
                <div>
                  <label className='block text-gray-700 font-semibold mb-2'>Phone *</label>
                  <input
                    type='tel'
                    name='phone'
                    placeholder='+91 XXXXX XXXXX'
                    value={formData.phone}
                    onChange={handleChange}
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                    required
                  />
                </div>
              </div>

              <button
                type='submit'
                className='w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700'
              >
                Submit Exchange Request
              </button>
            </form>
          </div>

          {/* Info Box */}
          <div className='space-y-6'>
            <div className='bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg'>
              <h3 className='text-lg font-bold text-blue-600 mb-3'>Exchange Policy</h3>
              <ul className='space-y-2 text-sm text-gray-700'>
                <li>✓ Free exchange within 30 days</li>
                <li>✓ Product must be unused</li>
                <li>✓ Original packaging required</li>
                <li>✓ Free return pickup</li>
                <li>✓ Quick processing</li>
              </ul>
            </div>

            <div className='bg-green-50 border-l-4 border-green-600 p-6 rounded-lg'>
              <h3 className='text-lg font-bold text-green-600 mb-3'>How It Works</h3>
              <ol className='space-y-2 text-sm text-gray-700'>
                <li><strong>1.</strong> Fill the form with details</li>
                <li><strong>2.</strong> We'll verify your request</li>
                <li><strong>3.</strong> Schedule pickup</li>
                <li><strong>4.</strong> Get replacement shipped</li>
              </ol>
            </div>

            <div className='bg-orange-50 border-l-4 border-orange-600 p-6 rounded-lg'>
              <h3 className='text-lg font-bold text-orange-600 mb-3'>Need Help?</h3>
              <p className='text-sm text-gray-700 mb-3'>Contact our support team:</p>
              <div className='space-y-2 text-sm'>
                <p><strong>📧 Email:</strong> support@deepavastra.com</p>
                <p><strong>📱 Phone:</strong> 1-800-123-4567</p>
                <p><strong>⏰ Hours:</strong> 9 AM - 6 PM (Mon-Fri)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
