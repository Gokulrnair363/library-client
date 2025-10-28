
import React from 'react';
import { Container, Navbar, Nav, Button} from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useNavigate } from 'react-router-dom';

function Headerss() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
      localStorage.removeItem('isAdmin');
    navigate('/');
  };

  return (
    <Navbar bg='dark' variant='dark' expand='lg'>
      <Container>
       
        <Navbar.Brand className='text-warning' href='/user-dashboard'><i class="fa-solid fa-book text-primary"></i> LMS</Navbar.Brand>
        <Navbar.Toggle aria-controls='basic-navbar-nav' />
        <Navbar.Collapse id='basic-navbar-nav'>
          <Nav className='ms-auto align-items-center'>
            <LinkContainer to='/user-dashboard'>
              <Nav.Link className='text-info'>User Dashboard</Nav.Link>
            </LinkContainer>
            <LinkContainer to='/borrowed'>
              <Nav.Link className='text-info'>Borrowed Books</Nav.Link>
            </LinkContainer>
            <Button style={{borderRadius:'5px'}} variant='outline-danger' className='ms-3' onClick={handleLogout}>
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Headerss;
