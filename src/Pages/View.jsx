import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishList } from '../Redux/WhislistSlice'
import { addToCart } from '../Redux/CartSlice'

function View() {
 
   const [product,setProduct]=useState({})
   const dispatch=useDispatch()
   const userWishlist=useSelector(state=>state.wishlistReducer) 



  const {id}=useParams()
  // console.log(id);
  console.log(product);
   

  const handleAddToWishlist=()=>{
    const existingProduct =userWishlist?.find(item=>item.id ==product.id)
    if(existingProduct){
      alert("Product Already in your Wishlist...Add Another!!!")
    }else{
      dispatch(addToWishList(product))
    }
  }

  useEffect(()=>{
    const allProducts=JSON.parse(sessionStorage.getItem("allProducts"))
    // console.log(allProducts);
    setProduct(allProducts.find(item=>item.id==id))
    

  },[])
  

  return (
    <>
      <Header />

      <div className='grid grid-cols-2 gap-10 pt-10 mb-10'>
        <div className='flex flex-col items-center justify-center  mt-15'>
          <img className='w-100' src={product?.thumbnail} alt="" />


          {/* button */}
          <div className='flex gap-10 mt-5' >
            <button onClick={handleAddToWishlist} className='bg-blue-600 text-white px-4 py-2 rounded'>ADD TO WISHLIST</button>
            <button onClick={()=>dispatch(addToCart(product))} className='bg-green-500 text-white px-4 py-2 rounded'>ADD TO CART</button>
          </div>
        </div>

        <div className='mt-20'>
          <h2 className='text-3xl font-bold text-black mb-2'>{product?.title}</h2>

          
          <p className='text-red-600 font-bold text-2xl mb-2 '>${product.price}</p>
          <p className='text-black font-semibold text-xl'>Brand : <span className='font-medium'>{product?.brand}</span></p>
          <p className='text-black font-semibold text-xl' >Category : <span className='font-medium'>{product?.category}</span></p>
          <p className='text-black font-semibold text-xl'>Description : <span className='font-medium'>{product?.description}<br />
            </span></p>

          <h3 className='text-2xl font-bold mt-6 mb-3'> Client Reviews</h3>

          {
            product?.reviews?.length> 0 && 
            product?.reviews?.map((item)=>(
               <div className='rounded p-2 shadow mt-2 text-xl'>
            <p><span>{item?.reviewerName}</span>:{item?.comment}</p>
            <p>Rating :{item?.rating} <FontAwesomeIcon icon={faStar} className='text-yellow-400'/> </p>
          </div>
            ))
          }
        </div>
      </div>

    </>
  )
}

export default View
