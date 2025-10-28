import React, { useState, useEffect } from 'react';
import { FloatingLabel, Button, Form, Modal } from 'react-bootstrap';
import { commonAPI } from '../Services/commonAPI';
import { addBookAPI } from '../Services/allAPI';

function Add({ fetchBooks }) {
  const [show, setShow] = useState(false);
  const [preview, setPreview] = useState('');
  const [fileStatus, setFileStatus] = useState(false); // true anenkil invalid avum
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    author: '',
    image: null
  });

 
  useEffect(() => {
    if (formData.image) {
      const type = formData.image.type;
      if (type === 'image/png' || type === 'image/jpeg' || type === 'image/jpg') {
        setPreview(URL.createObjectURL(formData.image));
        setFileStatus(false);
      } else {
        alert('Please upload only PNG, JPG, or JPEG formats');
        setPreview('');
        setFileStatus(true);
      }
    } else {
      setPreview('');
      setFileStatus(false);
    }
  }, [formData.image]);

  const handleClose = () => {
    setShow(false);
    setFormData({
      title: '',
      category: '',
      author: '',
      image: null
    });
    setPreview('');
    setFileStatus(false);
  };

  const handleShow = () => setShow(true);

  const handleUpload = async () => {
    const { title, category, author, image } = formData;

    // Check if any field  or image is  empty
    if (!title.trim() || !category.trim() || !author.trim() || !image || fileStatus) {
      alert('All fields are required and image must be in PNG/JPG/JPEG format.');
      return;
    }

    const data = new FormData();
    data.append('title', title);
    data.append('category', category);
    data.append('author', author);
    data.append('bookImage', image);

    try {
      await commonAPI('post', addBookAPI, data, {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${localStorage.getItem('token')}`
      });
      fetchBooks();
      handleClose();
    } catch (err) {
      alert(err.response?.data?.message || 'Book upload failed');
    }
  };

  return (
    <div className='d-flex justify-content-center m-1'>
      <Button className='btn btn-warning' style={{ width: '200px' }} onClick={handleShow}>
        <i className="fa-solid fa-plus"> Add Books</i>
      </Button>

      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} size='lg'>
        <Modal.Header closeButton>
          <Modal.Title>Add Book</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className='row'>
            <div className="col-6">
              <label>
                <input
                  type='file'
                  accept='image/png, image/jpg, image/jpeg'
                  style={{ display: 'none' }}
                  onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
                />
                <img
                  style={{ margin: '20px', marginLeft: '5%', width: '100%' }}
                  src={preview || 'https://static.thenounproject.com/png/1269202-200.png'}
                  alt='upload'
                />
              </label>
              {fileStatus && (
                <p className="text-danger text-center mt-2">
                  Only PNG, JPG, or JPEG formats are allowed
                </p>
              )}
            </div>
            <div className='col-6'>
              <Form>
                <FloatingLabel controlId="floatingTitle" label="Book Title" className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Book Title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </FloatingLabel>
                <FloatingLabel controlId="floatingCategory" label="Book Category" className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  />
                </FloatingLabel>
                <FloatingLabel controlId="floatingAuthor" label="Book Author" className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Author"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  />
                </FloatingLabel>
              </Form>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button variant="primary" onClick={handleUpload}>Upload</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Add;
