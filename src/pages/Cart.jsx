import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap';
import Table from 'react-bootstrap/Table';
import { useDispatch, useSelector } from 'react-redux';
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import {  clearCart, decrementCart, incrementCart, removeFromCart } from '../redux/slices/cartSlice';
decrementCart


function Cart() {
  const dispatch= useDispatch()
  const cartArray = useSelector((state)=>state.cartReducer)
    console.log(cartArray);
    const [totalPrice,setTotalPrice] = useState("")

    //to hold cart product
      const [cartProducts,setcartProducts] = useState([])
      useEffect(()=>{
          setcartProducts(cartArray.cartItems)
          GrandTotal()
          
        },[cartArray])
        console.log(cartProducts);


        const GrandTotal = () => {
       let total = 0;

       total = cartArray.cartItems.map((item) => item.totalPrice).reduce((a, b) => a + b,0);

       console.log(total);
       setTotalPrice(total)
}
        
      const BuyNow=()=>{
        if(confirm("Aresure to buy this items?")){
          alert("order placed successfully")
          dispatch(clearCart())
          settotal("")
        }else{
          alert("check Your cart")
        }
      }
        
        
    
  return (
    <div className='p-5'>
  
    <Row className='p-5'>
        <Col className='w-75'>
        <h3>Products Details</h3>
        
       <Table striped className='shadow'>
      <thead>
        <tr>
          <th> Id</th>
          <th>Title</th>
          <th>Image</th>
          <th>Quantity</th>
           <th>Price</th>
          <th>Action</th>
         					
        </tr>
      </thead>
        <tbody>
     {
      cartProducts.length>0 ? cartProducts.map(item => 
       
        <tr>
          <td>{item.id}</td>
          <td>{item.title}</td>
          <td><img src={item.thumbnail}width={'70px'}  alt="" /></td>
          <td>
            <div className='d-flex justify-content-evenly'>
                <button onClick={()=>dispatch(decrementCart(item))} className='btn btn-secondary'>-</button>
                <input type="text" readOnly style={{width:"30px"}} value={item.quantity}/>
                  <button onClick={()=>dispatch(incrementCart(item))} className='btn btn-secondary'>+</button>
            </div>
          </td>
           <td>${Math.ceil(item.totalPrice)}</td>
          <td >
            <button onClick={()=>dispatch(removeFromCart(item.id))}>< MdDelete /></button>
            {/* <button><FaEdit/></button> */}
          </td>
          
        </tr>
       
      
      
      ):"No items in Cart"
     }
      </tbody>
     </Table>
    
        </Col>
         <Col  className='pt-5 w-25'>
            <div className="card p-3   text-center shadow">
                <h3 className='text-center'>Cart Summary</h3>
                <h1>${Math.ceil(totalPrice)}</h1>
                <button  onClick={BuyNow} className='btn btn-success my-5' style={{width:'140px',marginLeft:'210px'}}>Buy Now</button>

            </div>
         </Col>
      </Row>

    </div>
  )
}

export default Cart
