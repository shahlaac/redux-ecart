import React from 'react'
import { Link } from 'react-router-dom';

function Card({ products }) {
    console.log(products);
    

  return (

    <div>
        <div className="row m-3">
            {products.map((item)=>(
                <div className="col ">
                   <Link className='text-decoration-none text-danger' to={`/viewProducts/${item.id}`}>
                    <div style={{width:'400px'}} className="border text-center m-3 shadow pb-3 bg-body-tertiary">
                        <img src={item.thumbnail} alt="" />
                        <h3 className='text-center'>{item.title}</h3>
                        {/* <button className='btn btn-danger'>View Product</button> */}
                    </div></Link>
                   
                </div>

            ))}
        </div>
      
    </div>
  )
}

export default Card
