import { BASE_URL } from './server_url';

// Auth
export const registerAPI = `${BASE_URL}/api/auth/register`;
export const loginAPI = `${BASE_URL}/api/auth/login`;

// Books
export const addBookAPI = `${BASE_URL}/api/books/add`;
export const getAllBooksAPI = `${BASE_URL}/api/books/getAllBooks`;
export const updateBookAPI = (bid) => `${BASE_URL}/api/books/${bid}/update`;
export const deleteBookAPI = (bid) => `${BASE_URL}/api/books/${bid}/delete`;

// Borrowing
export const borrowBookAPI = `${BASE_URL}/api/books/borrow`;
export const getBorrowedBooksAPI = `${BASE_URL}/api/books/borrowed`;
export const returnBookAPI = (borrowId) => `${BASE_URL}/api/books/return/${borrowId}`;
export const deleteBorrowAPI = (borrowId) => `${BASE_URL}/api/books/borrow/delete/${borrowId}`; 

// Admin
export const getAllUsersAPI = `${BASE_URL}/api/admin/users`;
export const toggleBlockAPI = (uid) => `${BASE_URL}/api/admin/block/${uid}`;
export const getAllBorrowedAdminAPI = `${BASE_URL}/api/admin/borrowed-books`;
export const markReturnedAPI = (bid) => `${BASE_URL}/api/admin/return/${bid}`;
