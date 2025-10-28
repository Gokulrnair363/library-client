import React, { useEffect, useState } from 'react';
import { Button, Table } from 'react-bootstrap';
import { commonAPI } from '../Services/commonAPI';
import { getAllBorrowedAdminAPI, markReturnedAPI } from '../Services/allAPI';
import Header from './Header';

function BorrowDetails() {
  const [borrowed, setBorrowed] = useState([]);

  const fetchBorrowed = async () => {
    try {
      const result = await commonAPI('get', getAllBorrowedAdminAPI, {}, {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      });
      setBorrowed(result.data);
    } catch (err) {
      console.error('Failed to fetch borrowed books');
    }
  };

  const handleMarkReturned = async (id) => {
    try {
      await commonAPI('put', markReturnedAPI(id), {}, {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      });
      fetchBorrowed(); // Refresh chyyan
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to mark as returned');
    }
  };

  useEffect(() => {
    fetchBorrowed();
  }, []);

  return (
  <div
  style={{
    minHeight: '100vh',
backgroundImage: `url("https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1350&q=80")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
>
  <div
    className=""
    style={{
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(5px)',
      minHeight: '100vh',
    }}
  >
    <Header />

    <h3 className="text-center text-warning fw-bold mb-4 p-5 display-6">📄 Borrowed Book Records</h3>

    <div className="table-responsive">
      <Table
        striped
        bordered
        hover
        responsive
        variant="dark"
        className="glass-table text-center shadow "
        style={{ borderRadius: '12px', overflow: 'hidden' }}
      >
        <thead className="table-head-glass text-light">
          <tr>
            <th>#</th>
            <th>User</th>
            <th>Book</th>
            <th>📅 Borrow Date</th>
            <th>📌 Due Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {borrowed.map((record, idx) => (
            <tr key={record._id}>
              <td>{idx + 1}</td>
              <td className="fw-semibold">{record?.user?.name}</td>
              <td>{record?.book?.title}</td>
              <td>{new Date(record.borrowDate).toLocaleDateString()}</td>
              <td>{new Date(record.dueDate).toLocaleDateString()}</td>
              <td className={record.status === 'returned' ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                {record.status === 'returned' ? '✅ Returned' : '📚 Borrowed'}
              </td>
              <td>
                {record.status !== 'returned' && (
                  <Button
                    variant="success"
                    size="sm"
                    className="rounded-pill fw-semibold glow-btn"
                    onClick={() => handleMarkReturned(record._id)}
                  >
                    Mark as Returned
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  </div>
</div>

  );
}

export default BorrowDetails;
