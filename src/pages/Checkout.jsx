import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { Package, MapPin, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import OrderConfirmation from '../pages/OrderConfirmation'

const Checkout = () => {

  const { cartTotal, clearCart, cart } = useCart();

  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const [isConfirmed, setIsConfirmed] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setIsConfirmed(true);
  }

  if (isConfirmed) return <OrderConfirmation deliveryDetails={deliveryDetails} />

  return (
    <>
      <div className='container mx-auto px-4 md:px-8 pt-8 '>
        <h2 className='text-5xl font-extrabold text-white tracking-tight mb-10 '>Finalize Order</h2>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-10 items-center justify-between   '>

          <div className='lg:col-span-2 p-8 bg-gray-900  rounded-2xl shadow-2xl border border-gray-800  '>
            <h3 className='text-3xl font-extrabold text-orange-400 flex gap-2  items-center  mb-6 border-b border-gray-700 pb-4'>
              <MapPin className='w-7 h-7 ' />
              Shipping Information
            </h3>

            <form onSubmit={handleSubmit} className='space-y-6'>
              {Object.keys(deliveryDetails).map((key) => (
                <div key={key}>
                  <label htmlFor={key} className='block text-sm font-semibold text-gray-300 capitalize mb-1'>
                    {key === "zip" ? "Pin Code" : key}
                  </label>
                  <input
                    type={key === "zip" ? "number" : "text"}
                    id={key}
                    name={key}
                    value={deliveryDetails[key]}
                    onChange={handleChange}
                    required
                    className='border w-full rounded-lg shadow-inner  border-gray-700 outline-none px-5 py-3 mt-1 block text-white bg-gray-800 placeholder:bg-gray-500 hover:ring-3 hover:ring-cyan-400'
                  />
                </div>
              ))}

              <div className='pt-6'>

                <button
                  type="submit"
                  className=' w-full   py-4  bg-orange-600 text-white font-extrabold text-xl rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-200 flex items-center justify-center space-x-2 transform hover:ring-2 hover:ring-orange-600 uppercase tracking-wider'>
                  <Zap className='w-6 h-6' />
                  <span>Pay and Confirm Order ₹{cartTotal.toFixed(2)}</span>
                </button>
              </div>
            </form>

          </div>

          {/* Order Summary in Checkout */}
          <div className='lg:col-span-1 p-8 bg-gray-900 rounded-2xl shadow-2xl border-l-4 sticky top-20 h-fit border border-orange-800'>
            <h3 className='text-3xl font-bold text-white mb-5 border-b border-y-gray-700 pb-3 flex items-center space-x-2'>
              <Package className='w-6 h-6 text-orange-400' />
              <span>Order Summary</span>
            </h3>

            <div className='text-gray-400 space-y-4'>
              {cart.map((item) => (
                <div key={item.id} className='flex justify-between border-b text-base border-gray-800 pb-2 '>
                  <span className='truncate text-gray-300'>{item.name}</span>
                  <span className='font-medium text-orange-300'>₹{item.price * item.quantity.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className='space-y-4 text-gray-400 '>
              <div className='flex justify-between text-xl mt-2'>
                <span>SubTotal:</span>
                <span className='font-semibold text-white'>₹{cartTotal.toFixed(2)}</span>
              </div>
              <div className='flex justify-between text-xl'>
                <span>Shipping(Express):</span>
                <span className='font-semibold text-green-400'>Free</span>
              </div>
              <div className='flex justify-between pt-6 border-t border-gray-700'>
                <span className='text-2xl font-extrabold  text-white'>Total Amount:</span>
                <span className='text-2xl font-extrabold text-orange-400'>₹{cartTotal.toFixed(2)}</span>
              </div>
            </div>

          </div>

        </div>
      </div>

    </>
  )
}

export default Checkout