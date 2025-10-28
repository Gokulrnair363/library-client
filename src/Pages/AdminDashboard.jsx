import React, { useEffect, useState } from 'react';
import Header from '../Components/Header';
import { Button, Card, ListGroup, Row } from 'react-bootstrap';
import { getAllBooksAPI, deleteBookAPI } from '../Services/allAPI';
import { commonAPI } from '../Services/commonAPI';
import Add from '../Components/Add';
import Edit from '../Components/EditProject';
import { BASE_URL } from '../Services/server_url';
function AdminDashboard() {
  const [books, setBooks] = useState([]);
const [showEdit, setShowEdit] = useState(false);
const [selectedBook, setSelectedBook] = useState(null);

const openEditModal = (book) => {
  setSelectedBook(book);
  setShowEdit(true);
};
  const fetchBooks = async () => {
    try {
      const result = await commonAPI('get', getAllBooksAPI);
      setBooks(result.data);
    } catch (err) {
      console.error(err);
    }
  };



  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await commonAPI('delete', deleteBookAPI(id), {});
        fetchBooks();
      } catch (err) {
        alert('Failed to delete book');
      }
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);


  return (
    <div
  style={{
    minHeight: '100vh',
    backgroundImage: `url("https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1350&q=80")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    overflowX: 'hidden',
  }}
>
  <Header />

  {/* Marquee Title */}
  <div className="py-3 ">
    <marquee scrollamount="36">
      <h1
        className="fw-bold text-center display-4"
        style={{
          color: 'orange',
          fontStyle: 'italic',
          textShadow: '2px 2px 8px gold',
          letterSpacing: '2px',
        }}
      >
        📚 Admin Dashboard
      </h1>
    </marquee>
  </div>

  {/* Add Book Form */}
  <div className="px-4 py-3">
    <Row className="justify-content-center">
      <Add fetchBooks={fetchBooks} />
    </Row>
  </div>

  {/* Book Section Heading */}
  <div className="bg-secondary text-center py-3 text-info shadow">
    <h3 className="mb-0 fw-bold">📘 Library Books</h3>
  </div>

  {/* Book Cards */}
  <div className="px-4 pb-5">
    <Row className="justify-content-center">
      {books?.map((book) => (
        <Card key={book._id} className="admin-book-card m-3 p-0 text-white">
          <Card.Img
            variant="top"
src={`${BASE_URL}/uploads/${book.image}`}
            height={250}
            style={{
              objectFit: 'cover',
              borderTopLeftRadius: '1rem',
              borderTopRightRadius: '1rem',
            }}
          />
          <Card.Body className="bg-dark bg-opacity-50">
            <Card.Title className="fw-bold fs-5 fst-italic">{book?.title}</Card.Title>
            <Card.Text className="fst-italic">{book?.description}</Card.Text>
          </Card.Body>
          <ListGroup className="list-group-flush">
            <ListGroup.Item className="bg-light text-dark fw-semibold fst-italic">
              {book?.category}
            </ListGroup.Item>
            <ListGroup.Item className="bg-light text-dark fw-semibold fst-italic">
              {book?.author}
            </ListGroup.Item>
          </ListGroup>
          <Card.Body className="bg-dark bg-opacity-50">
            <Button
              variant="danger"
              className="w-100 rounded-pill fw-semibold glow-btn mb-2"
              onClick={() => handleDelete(book._id)}
            >
              🗑 Delete
            </Button>
            <Button
              variant="info"
              className="w-100 rounded-pill fw-semibold"
              onClick={() => openEditModal(book)}
            >
              ✏️ Edit
            </Button>
          </Card.Body>
        </Card>
      ))}
    </Row>
  </div>

  {/* Edit Modal */}
  <Edit
    show={showEdit}
    handleClose={() => setShowEdit(false)}
    selectedBook={selectedBook}
    fetchBooks={fetchBooks}
  />
</div>
  );
  
}

export default AdminDashboard;
