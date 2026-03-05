import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
});

// --- Authors ---
export const getAuthors = () => API.get('/authors/');
export const getAuthor = (id: number) => API.get(`/authors/${id}/`);
export const createAuthor = (data: any) => API.post('/authors/', data);
export const updateAuthor = (id: number, data: any) => API.put(`/authors/${id}/`, data);
export const deleteAuthor = (id: number) => API.delete(`/authors/${id}/`);

// --- Books ---
export const getBooks = () => API.get('/books/');
export const getBook = (id: number) => API.get(`/books/${id}/`);
export const createBook = (data: any) => API.post('/books/', data);
export const updateBook = (id: number, data: any) => API.put(`/books/${id}/`, data);
export const deleteBook = (id: number) => API.delete(`/books/${id}/`);

// --- Members ---
export const getMembers = () => API.get('/members/');
export const getMember = (id: number) => API.get(`/members/${id}/`);
export const createMember = (data: any) => API.post('/members/', data);
export const updateMember = (id: number, data: any) => API.put(`/members/${id}/`, data);
export const deleteMember = (id: number) => API.delete(`/members/${id}/`);

// --- Borrowings ---
export const getBorrowings = () => API.get('/borrowings/');
export const getBorrowing = (id: number) => API.get(`/borrowings/${id}/`);
export const createBorrowing = (data: any) => API.post('/borrowings/', data);
export const updateBorrowing = (id: number, data: any) => API.put(`/borrowings/${id}/`, data);
export const deleteBorrowing = (id: number) => API.delete(`/borrowings/${id}/`);