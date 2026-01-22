
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'credit-card',
    cardNumber: '',
    cardExpiry: '',
    cardCVV: ''
  })
  const [orderPlaced, setOrderPlaced] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    } else {
      // Place order
      setOrderPlaced(true)
      localStorage.setItem('cart', JSON.stringify([]))
      setTimeout(() => navigate('/'), 2000)
    }
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <div className='bg-blue-600 text-white p-4 shadow-lg'>
        <div className='max-w-6xl mx-auto flex justify-between items-center'>
          <button onClick={() => navigate('/')} className='text-2xl font-bold hover:opacity-80'>
            ← DeepaVastra
          </button>
          <h1 className='text-2xl font-bold'>Checkout</h1>
        </div>
      </div>

      {orderPlaced && (
        <div className='bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg m-4 text-center'>
          ✓ Order placed successfully! Redirecting to home...
        </div>
      )}

      <div className='max-w-6xl mx-auto p-6'>
        {/* Progress */}
        <div className='flex justify-between mb-8'>
          {[1, 2, 3].map(s => (
            <div key={s} className='flex-1'>
              <div className={`h-2 ${s <= step ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
              <p className={`text-center mt-2 font-semibold ${s <= step ? 'text-blue-600' : 'text-gray-400'}`}>
                {s === 1 ? 'Shipping' : s === 2 ? 'Payment' : 'Confirmation'}
              </p>
            </div>
          ))}
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Form */}
          <div className='lg:col-span-2 bg-white rounded-lg shadow p-6'>
            <form onSubmit={handleSubmit} className='space-y-4'>
              {step === 1 && (
                <>
                  <h2 className='text-2xl font-bold text-gray-800 mb-6'>Shipping Address</h2>
                  <div className='grid grid-cols-2 gap-4'>
                    <input
                      type='text'
                      name='name'
                      placeholder='Full Name'
                      value={formData.name}
                      onChange={handleChange}
                      className='col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                      required
                    />
                    <input
                      type='email'
                      name='email'
                      placeholder='Email'
                      value={formData.email}
                      onChange={handleChange}
                      className='col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                      required
                    />
                    <input
                      type='tel'
                      name='phone'
                      placeholder='Phone Number'
                      value={formData.phone}
                      onChange={handleChange}
                      className='col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                      required
                    />
                    <input
                      type='text'
                      name='address'
                      placeholder='Street Address'
                      value={formData.address}
                      onChange={handleChange}
                      className='col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                      required
                    />
                    <input
                      type='text'
                      name='city'
                      placeholder='City'
                      value={formData.city}
                      onChange={handleChange}
                      className='px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                      required
                    />
                    <input
                      type='text'
                      name='state'
                      placeholder='State'
                      value={formData.state}
                      onChange={handleChange}
                      className='px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                      required
                    />
                    <input
                      type='text'
                      name='pincode'
                      placeholder='Pincode'
                      value={formData.pincode}
                      onChange={handleChange}
                      className='col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                      required
                    />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className='text-2xl font-bold text-gray-800 mb-6'>Payment Method</h2>
                  <div className='space-y-3 mb-6'>
                    {['credit-card', 'debit-card', 'upi', 'net-banking'].map(method => (
                      <label key={method} className='flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-blue-50'>
                        <input
                          type='radio'
                          name='paymentMethod'
                          value={method}
                          checked={formData.paymentMethod === method}
                          onChange={handleChange}
                          className='w-4 h-4'
                        />
                        <span className='ml-3 font-semibold'>
                          {method === 'credit-card' && '💳 Credit Card'}
                          {method === 'debit-card' && '💳 Debit Card'}
                          {method === 'upi' && '📱 UPI'}
                          {method === 'net-banking' && '🏦 Net Banking'}
                        </span>
                      </label>
                    ))}
                  </div>

                  {['credit-card', 'debit-card'].includes(formData.paymentMethod) && (
                    <div className='space-y-4 bg-gray-50 p-4 rounded-lg'>
                      <input
                        type='text'
                        name='cardNumber'
                        placeholder='Card Number'
                        value={formData.cardNumber}
                        onChange={handleChange}
                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                        required
                      />
                      <div className='grid grid-cols-2 gap-4'>
                        <input
                          type='text'
                          name='cardExpiry'
                          placeholder='MM/YY'
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          className='px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                          required
                        />
                        <input
                          type='text'
                          name='cardCVV'
                          placeholder='CVV'
                          value={formData.cardCVV}
                          onChange={handleChange}
                          className='px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                          required
                        />
                      </div>
                    </div>
                  )}
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className='text-2xl font-bold text-gray-800 mb-6'>Order Confirmation</h2>
                  <div className='bg-blue-50 border border-blue-200 rounded-lg p-6 space-y-3'>
                    <div className='flex justify-between'>
                      <span className='font-semibold'>Name:</span>
                      <span>{formData.name}</span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='font-semibold'>Email:</span>
                      <span>{formData.email}</span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='font-semibold'>Phone:</span>
                      <span>{formData.phone}</span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='font-semibold'>Address:</span>
                      <span>{formData.address}, {formData.city}, {formData.state} - {formData.pincode}</span>
                    </div>
                    <div className='flex justify-between pt-3 border-t'>
                      <span className='font-semibold'>Payment Method:</span>
                      <span className='capitalize'>{formData.paymentMethod.replace('-', ' ')}</span>
                    </div>
                  </div>
                </>
              )}

              <div className='flex gap-4 mt-8'>
                {step > 1 && (
                  <button
                    type='button'
                    onClick={() => setStep(step - 1)}
                    className='flex-1 bg-gray-300 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-400'
                  >
                    Back
                  </button>
                )}
                <button
                  type='submit'
                  className='flex-1 bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700'
                >
                  {step === 3 ? 'Place Order' : 'Continue'}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className='bg-white rounded-lg shadow p-6 h-fit'>
            <h3 className='text-xl font-bold text-gray-800 mb-4'>Order Summary</h3>
            <div className='space-y-2 pb-4 border-b'>
              <div className='flex justify-between text-gray-600'>
                <span>Subtotal:</span>
                <span>₹10,000</span>
              </div>
              <div className='flex justify-between text-gray-600'>
                <span>Shipping:</span>
                <span className='text-green-600'>FREE</span>
              </div>
              <div className='flex justify-between text-gray-600'>
                <span>Tax (18%):</span>
                <span>₹1,800</span>
              </div>
            </div>
            <div className='flex justify-between text-xl font-bold text-blue-600 mt-4'>
              <span>Total:</span>
              <span>₹11,800</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
