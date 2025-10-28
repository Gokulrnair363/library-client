import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { commonAPI } from '../Services/commonAPI';
import { registerAPI } from '../Services/allAPI';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [userData, setUserData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
     console.log(userData);
const res = await commonAPI('post', registerAPI, userData);

      alert('Registered Successfully');
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100"
      style={{ background: 'linear-gradient(to right, #43cea2, #185a9d)' }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col md={7} lg={6}>
            <Card className="shadow-lg p-4 rounded-4">
              <Card.Body>
                <h3 className="text-center mb-4 text-success">Create an Account</h3>
                <Form onSubmit={handleRegister}>
                  <Form.Group className="mb-3" controlId="formFirstName">
                    <Form.Label className="fw-bolder"> Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="John"
                      value={userData.name}
                      onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label className="fw-bolder">Email address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter email"
                      value={userData.email}
                      onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPassword">
                    <Form.Label className="fw-bolder">Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Password"
                      value={userData.password}
                      onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                    />
                  </Form.Group>

                  <Button variant="info" type="submit" className="w-100 fw-bolder text-white">
                    Register
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Register;
