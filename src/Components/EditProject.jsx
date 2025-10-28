import React, { useState, useEffect } from 'react';
import { Modal, Button, FloatingLabel, Form } from 'react-bootstrap';
import { commonAPI } from '../Services/commonAPI';
import { updateBookAPI } from '../Services/allAPI';

function Edit({ show, handleClose, selectedBook, fetchBooks }) {
  const [updatedData, setUpdatedData] = useState({
    title: '',
    category: '',
    author: '',
    image: null
  });

  useEffect(() => {
    if (selectedBook) {
      setUpdatedData({
        title: selectedBook.title || '',
        category: selectedBook.category || '',
        author: selectedBook.author || '',
        image: null
      });
    }
  }, [selectedBook]);

  const handleUpdate = async () => {
    const data = new FormData();
    data.append('title', updatedData.title);
    data.append('category', updatedData.category);
    data.append('author', updatedData.author);

    // Append new image only if one is selected
    if (updatedData.image) {
      data.append('bookImage', updatedData.image);
    }

    try {
      await commonAPI('put', updateBookAPI(selectedBook._id), data, {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${localStorage.getItem('token')}`
      });
      fetchBooks();
      handleClose();
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to update book');
    }
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Edit Book</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className='row'>
          <div className="col-6">
            <label>
              <input
                type='file'
                style={{ display: 'none' }}
                onChange={(e) => setUpdatedData({ ...updatedData, image: e.target.files[0] })}
              />
              <img
                style={{ margin: '20px', marginLeft: '5%', width: '100%' }}
                src={
                  updatedData.image
                    ? URL.createObjectURL(updatedData.image)
                    : selectedBook?.image
                    ? `http://localhost:8000/uploads/${selectedBook.image}`
                    : 'https://static.thenounproject.com/png/1269202-200.png'
                }
                alt='edit-img'
              />
            </label>
          </div>
          <div className='col-6'>
            <Form>
              <FloatingLabel controlId="floatingTitle" label="Book Title" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Book Title"
                  value={updatedData.title}
                  onChange={(e) => setUpdatedData({ ...updatedData, title: e.target.value })}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingCategory" label="Book Category" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Category"
                  value={updatedData.category}
                  onChange={(e) => setUpdatedData({ ...updatedData, category: e.target.value })}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingAuthor" label="Book Author" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Author"
                  value={updatedData.author}
                  onChange={(e) => setUpdatedData({ ...updatedData, author: e.target.value })}
                />
              </FloatingLabel>
            </Form>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Cancel</Button>
        <Button variant="success" onClick={handleUpdate}>Update</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default Edit;
