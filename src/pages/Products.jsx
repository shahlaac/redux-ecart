import React, { useEffect, useState } from 'react'
import Card from '../Components/Card'


function Products() {
    //1.define base url
    const baseUrl= 'https://dummyjson.com/products'

    //4.create a state for holding array data
    const [products,setProducts] =useState([])


    //2.define function for api fetching
    const fetchData = async()=>{
        const response = await fetch(baseUrl)
        console.log(response);
        const res = await response.json()
        console.log(res.products);
        setProducts(res.products)
    }
    console.log(products);
    
    //3. create UseEffect
    useEffect(() => { 
        fetchData()
    },[])



  return (
    <div>
       <Card products={products}/>
      
    </div>
  )
}

export default Products
