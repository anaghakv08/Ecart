import React from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { removeWishListItem } from '../Redux/WhislistSlice'
import { addToCart } from '../Redux/CartSlice'

function Wishlist() {

   const userWishlist=useSelector(state=>state.wishlistReducer)
     const userCart=useSelector(state=>state.cartReducer)
   
   const dispatch =useDispatch()


   //to add cart icon

   const handleAddToCart=(product)=>{
    dispatch (addToCart(product))
    dispatch(removeWishListItem(product?.id))
    const existingProduct = userCart?.find(item=> item?. id ==product.id)

    if(existingProduct){
      alert("Product Updated Succesfully")
    }
   }


   
  return (
    <>
     <Header />
            <div className='pt-36 mx-5'>
              <h1 className='text-3xl text-center text-red-500 font-bold my-5'>My Wishlist</h1>
               {userWishlist.length> 0 ?

                <div className='grid grid-cols-4 gap-4'>
                   {userWishlist?.map((product)=>(
                     <div className='rounded p-2 shadow '>
                        {/* image */}
                        <img height={"200px"} src={product?.thumbnail} alt="" />
                        
                            {/* title */}
                            <h3 className='text-center'>{product?.title}</h3>
                            {/* action buttons */}
                            <div className='flex justify-evenly text-2xl my-2'>
                              <button onClick={()=>dispatch(removeWishListItem(product?.id))}><FontAwesomeIcon icon={faHeartCircleXmark} className='text-red-500' /></button>
                              <button onClick={()=>handleAddToCart(product)}><FontAwesomeIcon icon={faCartShopping} className='text-green-500' /></button>
                            </div>
                    </div>
                   ))}
                </div>
               
              :<p>Your Wishlist Is Empty!....</p>
              }
            </div>
    </>
  )
}

export default Wishlist
