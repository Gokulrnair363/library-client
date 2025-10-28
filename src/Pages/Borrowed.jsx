import React, { useEffect, useState } from 'react';
import { Card, Col, Row, Button } from 'react-bootstrap';
import { commonAPI } from '../Services/commonAPI';
import Headerss from '../Components/Headerss';
import {
  returnBookAPI,
  getBorrowedBooksAPI,
  deleteBorrowAPI
} from '../Services/allAPI';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Borrowed() {
  const [borrowedBooks, setBorrowedBooks] = useState([]);

  const fetchBorrowedBooks = async () => {
    try {
      const result = await commonAPI('get', getBorrowedBooksAPI, {}, {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      });
      setBorrowedBooks(result.data);
    } catch (err) {
      toast.error('Failed to load borrowed books');
    }
  };

  const handleReturn = async (borrowId) => {
    try {
      await commonAPI('put', returnBookAPI(borrowId), {}, {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      });
      toast.success('Book returned successfully!');
      fetchBorrowedBooks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Return failed');
    }
  };

  const handleDelete = async (borrowId) => {
    toast.info('Deleting record...');

    try {
      await commonAPI('delete', deleteBorrowAPI(borrowId), {}, {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      });
      toast.success('Borrow record deleted');
      fetchBorrowedBooks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  useEffect(() => {
    fetchBorrowedBooks();
  }, []);

  return (
   <div
  style={{
    minHeight: '100vh',
    backgroundImage: `url("https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?auto=format&fit=crop&w=1350&q=80")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    position: 'relative',
    overflowX: 'hidden',
  }}
>
  <Headerss />

  <div className="p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', minHeight: '100vh' }}>
    <h3 className="text-center text-warning fw-bold mb-5 display-6">📖 Your Borrowed Books</h3>

    <Row>
      {borrowedBooks?.map((record) => (
        <Col key={record._id} md={6} lg={4} className="mb-4">
          <div className="book-hover-card">
            <Card className="text-white book-glass h-100">
              <Card.Img
                variant="top"
                src={`http://localhost:8000/uploads/${record.book?.image}`}
                height={250}
                style={{
                  objectFit: 'cover',
                  borderTopLeftRadius: '1rem',
                  borderTopRightRadius: '1rem',
                }}
              />
              <Card.Body>
                <Card.Title className="fw-bold fs-5">{record.book?.title}</Card.Title>
                <Card.Text className="text-light mb-3">
                  <strong>📅 Borrowed:</strong> {new Date(record.borrowDate).toLocaleDateString()} <br />
                  <strong>📌 Due:</strong> {new Date(record.dueDate).toLocaleDateString()}
                </Card.Text>

                {record.status === 'returned' ? (
                  <>
                    <Button variant="outline-success" disabled className="w-100 mb-2 rounded-pill fw-semibold">
                      ✅ Returned
                    </Button>
                    <Button
                      variant="danger"
                      className="w-100 rounded-pill glow-btn"
                      onClick={() => {
                        if (window.confirm("Are you sure you want to delete this returned record?")) {
                          handleDelete(record._id);
                        }
                      }}
                    >
                      🗑 Delete Record
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="warning"
                    className="w-100 rounded-pill glow-btn fw-semibold"
                    onClick={() => handleReturn(record._id)}
                  >
                    Return Book
                  </Button>
                )}
              </Card.Body>
            </Card>
          </div>
        </Col>
      ))}
    </Row>
  </div>

  <ToastContainer position="top-right" autoClose={2000} hideProgressBar />
</div>

  );
}

export default Borrowed;
