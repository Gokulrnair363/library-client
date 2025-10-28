    
import React, { useState } from 'react';
import { Container, Navbar, Badge, Button, Offcanvas } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

function Header({ insideUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
     localStorage.removeItem('isAdmin'); 
    navigate('/');
  };
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <Navbar bg="primary" className="d-flex justify-content-between px-3">
      <Container fluid>
        <Button variant="primary" style={{ width: "45px" }} onClick={handleShow}>
          <i className="fa-solid fa-ellipsis-vertical"></i>
        </Button>

        <Offcanvas className="bg-dark" show={show} onHide={handleClose}>
          <Offcanvas.Header closeButton>

          </Offcanvas.Header>
          <Offcanvas.Body>
            <div><Button variant='warning' style={{ width: '350px',margin:'10px' }}  as={Link} to="/userslist">UsersList</Button></div>
     
            <div><Button variant='info'  style={{ width: '350px',margin:'10px' }} as={Link} to="/borrowdetails">Borrow Details</Button></div>
            
            <div><Button variant='secondary' style={{ width: '350px',margin:'10px' }}  as={Link} to="/admin-dashboard">Dashboard</Button></div>
          </Offcanvas.Body>
        </Offcanvas>
        <Navbar.Brand as={Link} to="/admin-dashboard" className="text-white fw-bold">
          <img
            alt="logo"
            src="https://th.bing.com/th/id/R.eea29d08205379c3d5debe24d7cda0f7?rik=4ULYU0RVSdBXjg&riu=http%3a%2f%2fclipart-library.com%2fnewhp%2f1280px-Library_building_clipart.svg.png&ehk=dkTFFFUPT6vE4lV3kZ9z9jiWBuktfymolRZ6iDT2lFU%3d&risl=&pid=ImgRaw&r=0"
            width="30"
            height="30"
            className="d-inline-block align-top me-2"
          />
          Library Assistant
        </Navbar.Brand>

        <div className="d-flex align-items-center gap-3">
          {insideUser && (
            <Button
              as={Link}
              to="/borrowed"
              variant="outline-light"
              className="fw-bold"
            >
              <i className="fa-solid fa-book-open me-1"></i>
              Borrowed <Badge bg="warning">0</Badge>
            </Button>
          )}
          <Button variant="danger" onClick={handleLogout} className="fw-bold">
            Log Out
          </Button>
        </div>
      </Container>
    </Navbar>
  );
}

export default Header;
