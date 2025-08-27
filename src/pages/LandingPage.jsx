import React from 'react'
import { Link } from 'react-router-dom'
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage from '../Components/ExampleCarouselImage';


function LandingPage() {
  return (
    <div>
      <div> <Carousel fade>
      <Carousel.Item>
        <ExampleCarouselImage text="First slide" imageUrl={'https://i.pinimg.com/736x/37/11/45/3711457522a2d4656ef405dd29d64ac4.jpg'} />
        <Carousel.Caption>
           <Link to={'/products'}>
        <button className='btn btn-dark ms-1'>View Our products</button>
        </Link>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <ExampleCarouselImage text="Second slide" imageUrl={'https://i.pinimg.com/736x/b6/9d/46/b69d46756121b10059be94456e784c06.jpg'} />
        <Carousel.Caption>
           <Link to={'/products'}>
        <button className='btn btn-dark ms-1'>View Our products</button>
        </Link>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <ExampleCarouselImage text="Third slide" imageUrl={'https://i.pinimg.com/736x/2b/bd/8c/2bbd8cd10ee42fefa13311a2c639f18f.jpg'} />
        <Carousel.Caption>
           <Link to={'/products'}>
        <button className='btn btn-dark ms-1'>View Our products</button>
        </Link>
          
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </div>
    <div className='text-center my-5'>
      <h2>Featured Products</h2>
    </div>
    <div className='container'>
     <div className="row my-4">
       <div className="col-3 border p-3">
        <div  className='text-center'>
        <img width={'75%'} src={'https://i.pinimg.com/736x/ef/49/38/ef49385c0869fb6519ba6a6d118c56d7.jpg'} alt="" />
        </div>

        <div className='ms-5'>
          <p className='text-success  fw-bold mt-2'>In Stock</p>
          <h4 className=''>Gucci Sling Bag</h4>
          <div>
            <button className='btn btn-outline-success me-3'>Buy Now</button>
            <button className='btn btn-outline-warning'>Add to cart</button>

          </div>

        </div>
      </div>
      <div className="col-3 border p-3  ">
         <div style={{width:'200px'}} className='text-center ms-5'>
        <img width={'75%'} src={'https://i.pinimg.com/736x/7a/f7/bf/7af7bf5e3152a598403d2db2600834f8.jpg'} alt="" />
        </div>

        <div className='ms-5'>
          <p className='text-success  fw-bold mt-2'>In Stock</p>
          <h4 className=''>SheGlam Lip Gloss</h4>
          <div>
            <button className='btn btn-outline-success me-3'>Buy Now</button>
            <button className='btn btn-outline-warning'>Add to cart</button>

          </div>
      </div>
      </div>
      <div className="col-3 border p-3">
          <div style={{width:'300px'}} className='text-center '>
        <img width={'75%'} src={'https://i.pinimg.com/736x/8c/70/82/8c7082d0a539f061a066a9f05d040faf.jpg'} alt="" />
        </div>

        <div className='ms-5'>
          <p className='text-success  fw-bold mt-2'>In Stock</p>
          <h4 className=''>Eyelash Curler</h4>
          <div>
            <button className='btn btn-outline-success me-3'>Buy Now</button>
            <button className='btn btn-outline-warning'>Add to cart</button>

          </div>
          </div>
        
      </div>
      <div className="col-3 p-3 border">
         <div style={{width:'200px'}} className='text-center ms-5 '>
        <img width={'75%'} src={'https://i.pinimg.com/736x/bd/62/17/bd6217dd092419dfa7c0cceb8d3312c2.jpg'} alt="" />
        </div>

        <div className='ms-5'>
          <p className='text-success  fw-bold mt-2'>In Stock</p>
          <h4 className=''>Garnier Micellar Water</h4>
          <div>
            <button className='btn btn-outline-success me-3'>Buy Now</button>
            <button className='btn btn-outline-warning'>Add to cart</button>

          </div>
          </div>
        
      
        
      </div>
     </div>

    </div>

     <div className='container'>
     <div className="row my-4">
       <div className="col-3 border p-3">
        <div  className='text-center'>
        <img width={'75%'} src={'https://i.pinimg.com/736x/32/1f/99/321f990646a71f7df405f7e1c04fcc31.jpg'} alt="" />
        </div>

        <div className='ms-5'>
          <p className='text-success  fw-bold mt-2'>In Stock</p>
          <h4 className=''>Garnier Face Wipes</h4>
          <div>
            <button className='btn btn-outline-success me-3'>Buy Now</button>
            <button className='btn btn-outline-warning'>Add to cart</button>

          </div>

        </div>
      </div>
      <div className="col-3 border p-3  ">
         <div style={{width:'366px'}} className='text-center '>
        <img width={'75%'} src={'https://i.pinimg.com/736x/35/84/bb/3584bb89c4deb01b7f228e39bf7a8ffb.jpg'} alt="" />
        </div>

        <div className='ms-5'>
          <p className='text-success  fw-bold mt-2'>In Stock</p>
          <h4 className=''>Pixi Blush</h4>
          <div>
            <button className='btn btn-outline-success me-3'>Buy Now</button>
            <button className='btn btn-outline-warning'>Add to cart</button>

          </div>
      </div>
      </div>
      <div className="col-3 border p-3">
          <div style={{width:'300px'}} className='text-center '>
        <img width={'75%'} src={'https://i.pinimg.com/736x/76/64/4c/76644ceee5b17ba3694e07b762a68ec5.jpg'} alt="" />
        </div>

        <div className='ms-5'>
          <p className='text-success  fw-bold mt-2'>In Stock</p>
          <h4 className=''>elf Primer</h4>
          <div>
            <button className='btn btn-outline-success me-3'>Buy Now</button>
            <button className='btn btn-outline-warning'>Add to cart</button>

          </div>
          </div>
        
      </div>
      <div className="col-3 p-3 border">
         <div style={{width:'360px'}} >
        <img width={'75%'} src={'https://i.pinimg.com/736x/4e/98/46/4e98465c1fd62d52b663290c3904e8e4.jpg'} alt="" />
        </div>

        <div className='ms-5'>
          <p className='text-success  fw-bold mt-2'>In Stock</p>
          <h4 className=''> FitMe Foundation</h4>
          <div>
            <button className='btn btn-outline-success me-3'>Buy Now</button>
            <button className='btn btn-outline-warning'>Add to cart</button>

          </div>
          </div>
        
      
        
      </div>
       <div className="row">
        <div></div>
      </div>

     
     </div>
     

    </div>


      
      
    </div>
    
  )
}

export default LandingPage
