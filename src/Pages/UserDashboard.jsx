import React, { useEffect, useState } from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import { getAllBooksAPI, borrowBookAPI } from '../Services/allAPI';
import { commonAPI } from '../Services/commonAPI';
import Headerss from '../Components/Headerss';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function UserDashboard() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const fetchBooks = async () => {
    try {
      const result = await commonAPI('get', getAllBooksAPI);
      setBooks(result.data);
    } catch (err) {
      console.error('Error fetching books:', err);
    }
  };

  const handleBorrow = async (bookId) => {
    const borrowDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(borrowDate.getDate() + 7); //7 divasam gapulla date tharum

    try {
      await commonAPI('post', borrowBookAPI, { bookId, borrowDate, dueDate });
      toast.success('Book borrowed successfully!');
      setTimeout(() => navigate('/borrowed'), 1500);
    } catch (err) {
      toast.error(' Error borrowing book');
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const filteredBooks = books.filter((book) => {
    const regex = new RegExp(searchTerm, 'i');
    return (
      regex.test(book.title) ||
      regex.test(book.author) ||
      regex.test(book.category)
    );
  });

  return (
  <div
  style={{
    minHeight: '100vh',
    backgroundImage: `url("https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1350&q=80")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    position: 'relative',
    overflowX: 'hidden',
  }}
>
  <Headerss />

  <div className='p-4' style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', minHeight: '100vh' }}>
    <h3 className='text-center text-white fw-bold mb-4 display-6'>📚 Available Books</h3>

    {/* Search Bar */}
    <Form className="mb-5 d-flex justify-content-center">
      <Form.Group className="w-50 position-relative">
        <Form.Control
          type="text"
          placeholder="   Search books by title, author or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="rounded-pill px-4 py-2 shadow-lg border-0"
          style={{ fontSize: '1rem' }}
        />
        <i
          className="fa fa-search position-absolute text-muted"
          style={{
            top: '50%',
            left: '15px',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }}
        ></i>
      </Form.Group>
    </Form>

    <Row>
      {filteredBooks.length > 0 ? (
        filteredBooks.map((book) => (
          <Col key={book._id} md={6} lg={4} className="mb-4">
            <div className="book-hover-card">
              <Card className="text-white book-glass h-100">
                <Card.Img
                  variant="top"
                  src={`http://localhost:8000/uploads/${book.image}`}
                  height={250}
                  style={{
                    objectFit: 'cover',
                    borderTopLeftRadius: '1rem',
                    borderTopRightRadius: '1rem',
                  }}
                />
                <Card.Body>
                  <Card.Title className="fw-bold fs-5">{book.title}</Card.Title>
                  <Card.Text className="text-info">{book.category}</Card.Text>
                  <Card.Text>
                    <small className="text-light">Author: {book.author}</small>
                  </Card.Text>
                  <Button
                    variant="info"
                    className="rounded-pill w-100 fw-semibold glow-btn mt-2 text-dark"
                    onClick={() => handleBorrow(book._id)}
                  >
                    Borrow
                  </Button>
                </Card.Body>
              </Card>
            </div>
          </Col>
        ))
      ) : (
        <p className="text-center text-warning fs-5">No books found</p>
      )}
    </Row>
  </div>

  <ToastContainer position="top-right" autoClose={2000} hideProgressBar />
</div>
  );
}

export default UserDashboard;
