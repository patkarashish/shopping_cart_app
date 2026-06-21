import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const ProductCart = ({ product }) => {

const {addToCart} = useCart();

  return (<>
    <div className='bg-gray-900 rounded-xl shadow-xl transition duration-500 overflow-hidden flex flex-col h-full transform border border-gray-800 hover:scale-103 hover:shadow-orange-900/40 '>

      <Link to={`/product/${product.id}`} className='relative cursor-pointer overflow-hidden'>
        <img src={product.image} alt={product.name} className='w-full  h-56 object-cover object-center transition duration-500 hover:scale-110 group-hover:opacity-90' />

        <div className='absolute bottom-0 left-0 bg-orange-600/80 text-white px-5 py-2 text-sm rounded-tr-xl font-extrabold shadow-lg'>
        ₹ {product.price.toFixed(2)}
        </div>

      </Link>

      <div className='p-5 flex flex-col grow'>
         <Link to={`/product/${product.id}`}>
         <h3 className='text-2xl font-extrabold text-white mb-2 cursor-pointer hover:text-orange-400 transition duration-300 line-clamp-1'>
          {product.name}
         </h3>
         </Link>

         <p className='text-gray-400 text-sm mb-4 line-clamp-3 grow'>{product.description}</p>

         <div >
          <span className='px-3 py-1 text-sm font-bold rounded-full   shadow-md border border-cyan-500/30 shadow-cyan-500/30'>{product.category}</span>
         </div>

         <button 
         onClick={() => addToCart(product)}
         className='mx-auto w-full  mt-6 py-1.5  bg-orange-600 text-white font-black rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-200 flex items-center justify-center space-x-2 transform hover:ring-2 hover:ring-orange-600 uppercase tracking-wider'>
          <ShoppingCart className='w-5 h-5'/>
          <span >Add to Cart</span>
         </button>
      </div>
    </div>
  </>
  )
}

export default ProductCart