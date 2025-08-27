import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { FaHeart } from "react-icons/fa";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Col, Row } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { removeFromWishlist } from '../redux/slices/wishlistSlice';




function WishList() {
  const dispatch = useDispatch()
    // const dispatch = useDispatch()
  //to get state from store
  const wishlistArray = useSelector((state)=>state.wishlistReducer)
  console.log(wishlistArray);
  //to hold wishlist product
  const [wishlistProducts,setWishlistProducts] = useState([])

  useEffect(()=>{
    setWishlistProducts(wishlistArray.items)
  },[wishlistArray])
  console.log(wishlistProducts);
  
  return (
    <div >
        {/* wislist with products */}
        <Row className='p-5'>
           
           {
            wishlistProducts.length > 0 ? wishlistProducts.map(items => 
               <Col>
             <Card style={{ width: '19rem' }}>
      <Card.Img variant="top"  src={items.thumbnail} />
      <Card.Body>
       <div className='d-flex justify-content-around'>
         <Card.Title className='fs-6'> {items.title}</Card.Title>
        <Card.Title> {items.price}</Card.Title>
       </div>

      
       <div className='d-flex gap-3'>
         <Button  onClick={()=>dispatch(removeFromWishlist(items.id))}  variant="danger">Remove from wishlist</Button>
        <Button onClick={()=>dispatch(addToCart(product))} variant="warning">Add to cart</Button>

       </div>
      </Card.Body>
    </Card>
       </Col>) :
      //  empty wishlist
     
       <Row className='text-center'>
        <Col className='d-flex flex-column align-items-center ' >
        <img src="https://assets-v2.lottiefiles.com/a/66ad6e50-1181-11ee-bc75-f30f77bc4a03/2RYathb9em.gif" alt="" width={'30%'} />
        <p>Your wishlist was empty</p>
        <button className='btn btn-success my-5'>Shop More</button>
        </Col>
      </Row>
           }



         
        </Row>


      
      
    </div>
  )
}

export default WishList
