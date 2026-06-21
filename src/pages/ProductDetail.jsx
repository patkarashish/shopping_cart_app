import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { initialProducts } from '../data/product'
import { ChevronLeft, Tag, Zap, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const ProductDetail = () => {

  const { id } = useParams();
  const [product, setProduct] = useState();
  const { addToCart } = useCart();

  useEffect(() => {
    setProduct(initialProducts.find(data => data.id == id))
  }, [id])


  return (
    <>
      <div className='container mx-auto px-4 md:px-8 bg-gray-900 min-h-screen rounded-2xl shadow-2xl my-8 p-6 md:p-12 border border-gray-800 '>
        <Link to={'/'}>
          <button className='cursor-pointer flex items-center  text-gray-400 hover:text-orange-400/70 transition duration-150 mb-12 font-semibold text-lg'>
            <ChevronLeft className='w-6 h-6 mr-1' />
            <span>Back to all Products</span>
          </button>
        </Link>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-1'>
          <div className='w-full'>
            <img src={product?.image} alt={product?.image} className='w-80 h-80 object-cover rounded-2xl shadow-2xl shadow-gray-950/50 border-4 border-gray-800 mt-5' />
          </div>

          <div className='flex flex-col justify-between'>
            <div>
              <h1 className='text-4xl font-extrabold text-white mb-4  leading-tight tracking-tighter'>{product?.name}</h1>
            </div>

            <p className='text-3xl font-extrabold text-orange-400 mb-4 '>Rs. {product?.price?.toFixed(2)}</p>

            <h2 className='text-xl font-bold text-gray-200 mb-2 border-e-orange-900/50 pb-2 flex items-center space-x-2' >
              <Tag className='text-orange-400 w-5 h-5' />
              <span className=''>Product Overview</span>
            </h2>

            <p className='text-gray-500 text-lg leading-relaxed mb-3'>{product?.description}</p>

            <ul className='bg-gray-800 text-white space-y-3 rounded-xl p-4 border-gray-700 border'>
              <li className='flex items-center space-x-3 text-lg'>
                <Zap className='text-orange-400 w-5 h-5' />
                <span className=''>High Quality, Proffesional Grade Material</span>
              </li>

              <li className='flex items-center space-x-3 text-lg'>
                <Zap className='text-orange-400 w-5 h-5' />
                <span>Comprehensive 1-Year Manufacturer Warranty</span>
              </li>

              <li className='flex items-center space-x-3 text-lg'>
                <Zap className='text-orange-400 w-5 h-5' />
                <span>Immeduiate Shipping for In-Stock Items</span>
              </li>
            </ul>

            <button
              onClick={() => addToCart(product)}
              className=' w-full  mt-6 py-1.5  bg-orange-600 text-white font-black rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-200 flex items-center justify-center space-x-2 transform hover:ring-2 hover:ring-orange-600 uppercase tracking-wider'>
              <ShoppingCart className='w-5 h-5' />
              <span>Add to Cart</span>
            </button>

            <Link to={'/'}>
              <button className=' w-full  mt-6 py-1.5  bg-orange-800/20 text-white font-black rounded-full  cursor-pointer hover:bg-orange-700/30  transition duration-300 flex items-center justify-center space-x-2 transform  uppercase tracking-wider border border-orange-400'>
                <span className='text-orange-400'>Keep Shopping</span>
              </button>
            </Link>

          </div>
        </div>

      </div>
    </>
  )
}

export default ProductDetail