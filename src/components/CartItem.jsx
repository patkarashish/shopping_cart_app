import React from 'react'
import { useCart } from '../context/CartContext';
import { X } from 'lucide-react'

const CartItem = ({ item }) => {

  const { addToCart, removeFromCart } = useCart();

  const increaseQ = () => {
    console.log("first")
    addToCart(item)
  };
  const decreaseQ = () => {
    removeFromCart(item.id)
  };

  return (
    <div className='flex flex-col items-start sm:flex-row justify-between p-4 sm:p-6 bg-gray-900 rounded-xl shadow-2xl border-gray-800 transition duration-300 hover:border-orange-600/50'>

      <div className='flex items-center space-x-4 w-full sm:w-auto'>
        <img src={item.image} alt={item.name} className='w-24 h-24 object-cover rounded-lg border-2 border-gray-700' />
        <div className='grow'>
          <h3 className='text-xl text-white line-clamp-1 font-bold'>{item.name}</h3>

          <p className='text-orange-400'>{item.price.toFixed(2)}</p>
        </div>
      </div>
      <div className='flex items-center justify-between sm:justify-end w-full sm:w-2/5  sm:mt-0 space-x-4'>

        <div className='flex items-center  border border-gray-700 rounded-full overflow-hidden shadow-lg'>
          <button
            onClick={decreaseQ}
            className='transition duration-200  w-8 h-8 p-2 text-gray-400 bg-gray-800 hover:bg-gray-700 flex items-center justify-center'>-</button>
          <span className='px-3 text-base font-bold  text-white bg-gray-800'>{item.quantity}</span>
          <button
            onClick={increaseQ}
            className='transition duration-200  w-8 h-8 p-2 text-gray-400 bg-gray-800 hover:bg-gray-700 flex items-center justify-center'>+</button>
        </div>

        <p className='font-extrabold text-orange-400 w-24 text-right hidden md:block'>₹{(item.price * item.quantity).toFixed(2)}</p>
        <button
          onClick={() => removeFromCart(item.id, true)}
          className='p-3 bg-red-800/20 text-red-400 rounded-full border  border-red-800 hover:bg-red-800/40 transition duration-200 shadow-md'
        >
          <X className='w-5 h-5 ' />
        </button>

      </div>
    </div>


  )
}

export default CartItem