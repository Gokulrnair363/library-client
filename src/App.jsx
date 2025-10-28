
import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login';
import Register from './Pages/Register';
import AdminLogin from './Pages/AdminLogin';
import UserDashboard from './Pages/UserDashboard';
import Borrowed from './Pages/Borrowed';
import AdminDashboard from './Pages/AdminDashboard';
import UsersList from './Pages/UsersList';
import BorrowDetails from './Components/BorrowDetails';
import ProtectedRoute from './Components/ProtectedRoute'; 

function App() {
  return (
    <Routes>
 <Route path="/" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/admin-login" element={<AdminLogin />} />
      
<Route path="/user-dashboard" element={<ProtectedRoute userOnly><UserDashboard /> </ProtectedRoute> }/>
<Route path="/borrowed" element={<ProtectedRoute userOnly>  <Borrowed /></ProtectedRoute> }/>

<Route path="/admin-dashboard" element={ <ProtectedRoute adminOnly> <AdminDashboard /></ProtectedRoute> }/>
<Route path="/userslist" element={  <ProtectedRoute adminOnly>  <UsersList /></ProtectedRoute> }/>
<Route path="/borrowdetails"element={  <ProtectedRoute adminOnly>  <BorrowDetails /></ProtectedRoute> }/>
<Route path="/*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
