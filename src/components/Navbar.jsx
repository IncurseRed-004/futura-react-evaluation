import React from "react";
import { NavDropdown } from "react-bootstrap";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { CgProfile } from "react-icons/cg";
import { FaCartShopping } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { userLogout } from "../Redux/userSlice";
import "./Navbar.css"
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";

function Header({ search, setSearch }) {
  const { cartItems } = useSelector((state) => state.productState)


  const totalQuantity = cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const dispatch = useDispatch();

  const { user, isAuthenticated } = useSelector(
    (state) => state.userState
  );

  const handleLogout = () => {
    toast.success("Logout successful");
    dispatch(userLogout());
  };



  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">CartSub</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to='/'>Home</Nav.Link>
              <Nav.Link as={Link} to='/products'>Product</Nav.Link>
            </Nav>

            <Form className="d-flex mx-auto" style={{ width: "300px" }}>
              <InputGroup>
                <Form.Control
                  type="search"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </InputGroup>
            </Form>

            <Nav className="ms-auto">
              {!isAuthenticated && (
                <>
                  <Nav.Link as={Link} to='/login'>Login</Nav.Link>
                  <Nav.Link as={Link} to='/register'>Register</Nav.Link>
                </>
              )}





              <Nav.Link as={Link} to='/cart' className="position-relative">
                <FaCartShopping size={22} />
                <span className="cart-count">{totalQuantity}</span>
              </Nav.Link>


              {isAuthenticated && (
                <NavDropdown title={<CgProfile size={22} />} id="basic-nav-dropdown">
                  <NavDropdown.Item as={Link} to=''>Purchase Score</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to='/profile'>
                    Edit Profile
                  </NavDropdown.Item>
                  {(user?.role === "admin" || user?.role === "seller") && (
                    <>
                      <NavDropdown.Item as={Link} to="/admin/add-product">
                        Add Products
                      </NavDropdown.Item>

                      <NavDropdown.Item as={Link} to="/admin/list-products">
                        List Products
                      </NavDropdown.Item>


                    </>
                  )}
                  {user?.role === "admin" && (
                    <NavDropdown.Item as={Link} to="/admin/list-users">
                      List Users
                    </NavDropdown.Item>
                  )}
                  
                  <NavDropdown.Item as={Link} onClick={handleLogout} to="/login">
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              )}

            </Nav>

          </Navbar.Collapse>
        </Container>
      </Navbar>


    </>
  )
}
export default Header