import React, { useEffect, useState } from 'react';
import { Button, Table } from 'react-bootstrap';
import { commonAPI } from '../Services/commonAPI';
import { getAllUsersAPI, toggleBlockAPI } from '../Services/allAPI';
import Header from '../Components/Header';

function UsersList() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const result = await commonAPI('get', getAllUsersAPI);
      setUsers(result.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const handleBlockToggle = async (id) => {
    try {
      await commonAPI('put', toggleBlockAPI(id),{}, 
        {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      );
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to toggle user status');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
  <div
  style={{
    minHeight: '100vh',
    backgroundImage: `url("https://images.unsplash.com/photo-1534081333815-ae5019106621?auto=format&fit=crop&w=1350&q=80")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
>
  <div
    className=""
    style={{
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      minHeight: '100vh',
      backdropFilter: 'blur(5px)',
    }}
  >
    <Header />
    <h3 className="text-center text-info fw-bold mb-4 display-5 p-4">Registered Users</h3>

    <div className="table-responsive">
      <Table
        striped
        bordered
        hover
        variant="dark"
        className="glass-table text-center shadow"
        style={{
          borderRadius: '10px',
          overflow: 'hidden',
          backdropFilter: 'blur(8px)',
        }}
      >
        <thead className="table-head-glass text-light">
          <tr className="align-middle">
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Toggle</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => (
            <tr key={user._id}>
              <td>{idx + 1}</td>
              <td className="fw-semibold">{user.name}</td>
              <td>{user.email}</td>
              <td className={user.isBlocked ? 'text-danger fw-bold' : 'text-success fw-bold'}>
                {user.isBlocked ? 'Blocked' : ' Active'}
              </td>
              <td>
                <Button
                  variant={user.isBlocked ? 'success' : 'danger'}
                  size="sm"
                  className="rounded-pill fw-bold"
                  onClick={() => handleBlockToggle(user._id)}
                >
                  {user.isBlocked ? 'Unblock' : 'Block'}
                </Button>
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

export default UsersList;
