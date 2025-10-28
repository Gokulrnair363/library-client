import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { loginAPI } from '../Services/allAPI';
import { commonAPI } from '../Services/commonAPI';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const result = await commonAPI('post', loginAPI, {
        email,
        password,
        role: 'user'
      });

      if (result.data.user.isAdmin === 'true' || result.data.user.isAdmin === true) {
        alert('Admins are not allowed to login from here');
        return;
      }

      localStorage.setItem('token', result.data.token);
      localStorage.setItem('isAdmin', 'false'); //   user role set chyyum
      alert('Login successful');
      navigate('/user-dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return  (
   <>
  <div className="d-flex justify-content-end p-2" style={{ background: 'black' }}>
    <Button as={Link} to="/admin-login" variant="warning" className="fw-bold shadow rounded-pill">
      Admin LogIn
    </Button>
  </div>

  <div
    className="d-flex align-items-center justify-content-center min-vh-100"
    style={{
      backgroundImage: `url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1350&q=80')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative',
    }}
  >
    <div
      className="position-absolute top-0 start-0 w-100 h-100"
      style={{
        background: 'rgba(0, 0, 0, 0.6)',
        zIndex: 1,
      }}
    ></div>

    <Container style={{ zIndex: 2 }}>
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card
            className="shadow-lg p-4 rounded-4 border-0"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(15px)',
              WebkitBackdropFilter: 'blur(15px)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
            }}
          >
            <Card.Body>
              <h3 className="text-center mb-4 text-white fw-bold">📚 Library Login</h3>

              <Form onSubmit={handleLogin}>
                <Form.Group controlId="formEmail" className="mb-3">
                  <Form.Label className="text-white">Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="rounded-pill px-4 py-2 border-0 shadow-sm"
                  />
                </Form.Group>

                <Form.Group controlId="formPassword" className="mb-4">
                  <Form.Label className="text-white">Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="rounded-pill px-4 py-2 border-0 shadow-sm"
                  />
                </Form.Group>

                <Button
                  variant="light"
                  type="submit"
                  className="w-100 rounded-pill fw-bold py-2 neon-btn"
                >
                  Login
                </Button>

                <p className="mt-3 text-center text-light">
                  Haven't registered yet? <Link to="/register" className="text-info">Register Here</Link>
                </p>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  </div>
</>
  );
}

export default Login;
