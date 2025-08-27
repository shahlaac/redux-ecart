import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FaIndianRupeeSign } from "react-icons/fa6";
import { useDispatch } from 'react-redux';
import { addToWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';

function ViewProducts() {

  //usedispatch
  const dispatch = useDispatch()



  //api fetching
  //1,get current id from url
  // const params = useParams()
  // console.log(params);
  //5.create state for holding view product object
  const [product, setProduct] = useState({})
  const { id } = useParams()
  console.log(id);
  //2.define base url
  const baseUrl = `https://dummyjson.com/products/${id}`
  //3.define function
  const fetchProduct = async () => {
    const response = await fetch(baseUrl)
    console.log(response);
    const res = await response.json()
    console.log(res);//object
    setProduct(res)


  }
  console.log(product);
  console.log(product.reviews);
  console.log(product.reviews);



  useEffect(() => {
    fetchProduct()
  }, [])


  return (
    <div>
      <div className="container  d-flex   my-5">
        <div className="col-3">

          <img src={product.thumbnail} alt="" />
          <button onClick={()=>dispatch(addToWishlist(product))} className='btn btn-danger me-4'>Add to wishlist</button>
          <button onClick={()=>dispatch(addToCart(product))} className='btn btn-warning'>Add to Cart</button>

        </div>
        <div className="col-4 my-4">
          <div className=''>

            <div className='d-flex'>

              <button className='btn btn-danger rounded p-2 mb-2'>{product.availabilityStatus}</button>

            </div>

            <h1 className='text-success mb-3'>{product.title}</h1>
            <p >Price :<span className='fw-bold text-success'><FaIndianRupeeSign />{product.price}</span></p>

            <h6 className='text-success'> <span >Order Now With A Discount Of {product.discountPercentage} %</span></h6>
            <p>Category: <span className='fw-bold'>{product.category}</span></p>



            <p className=''>{product.description}</p>
            <p>Rating : <span className='fw-bold'>{product.rating}</span></p>



            <p><span className='fw-bold'>{product.brand}</span></p>
            <p className='text-danger'>{product.returnPolicy}</p>


          </div>
        </div>

      </div>
      {/* <div>
        <div className='text-center'><h4>Reviews</h4></div>
        <div className='row'>
          <div className="col">
           <p>{product.reviews}</p>
          </div>
          

        </div>
      </div> */}

    </div>
  )
}

export default ViewProducts
