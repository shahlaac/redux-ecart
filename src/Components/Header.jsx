import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { Link } from 'react-router-dom';




function Header() {
  return (
    <div>
      <Navbar expand="lg" className="bg-dark">
        <Container>
          <Navbar.Brand className='fs-2 text-light fw-bold' href="#home">Amazon</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">

            
            <Nav className="me-auto">
              <Nav.Link className='text-light' href="/">Home</Nav.Link>
              <Nav.Link className='text-light' href="/products">View Products</Nav.Link>
            </Nav>

            
            <Form className="d-flex ms-auto">
              <InputGroup>
                <Form.Control
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                />
                <Button variant="outline-light">Search</Button>
              </InputGroup>
            </Form>
            <Link to={"/wishlist"}>
               <button className='btn text-light  ms-5 fs-2' ><FaHeart /></button></Link>
           
            <Link to={"/cart"}>
               <button className='btn text-light  ms-5 fs-2' ><FaCartShopping /></button></Link>
           
              




          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header;
