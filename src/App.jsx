
import './App.css'
import { BsCart3 } from "react-icons/bs";
import Header from './Components/Header';
import { Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Products from './pages/Products';
import ViewProducts from './pages/ViewProducts';
import Pnf from './pages/Pnf';
import Footer from './Components/Footer';
import WishList from './pages/WishList';
import Cart from './pages/Cart';

function App() {

  return (
    <>


    <Header/>
    <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/viewProducts/:id' element={<ViewProducts/>}/>
      <Route path='/wishlist' element={<WishList/>}/>
      <Route path='/cart' element={<Cart/>}/>

      <Route path='*' element={<Pnf/>}/>



    </Routes>
    <Footer/>
      
    </>
  )
}

export default App
