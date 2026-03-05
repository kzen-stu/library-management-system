import React, { useEffect, useState } from 'react';
import { getBooks, createBook, updateBook, deleteBook, getAuthors } from '../Api';
import { Book, Author } from '../Types';

const emptyBook: Book = { title: '', isbn: '', author: 0, published_date: '', available_copies: 1 };

export default function Books() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [form, setForm] = useState<Book>(emptyBook);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAll = async () => {
    try {
      const [bRes, aRes] = await Promise.all([getBooks(), getAuthors()]);
      setBooks(bRes.data);
      setAuthors(aRes.data);
    } catch {
      setError('Failed to load books.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId !== null) {
        await updateBook(editingId, form);
      } else {
        await createBook(form);
      }
      setForm(emptyBook);
      setEditingId(null);
      setShowForm(false);
      fetchAll();
    } catch {
      setError('Failed to save book.');
    }
  };

  const handleEdit = (book: Book) => {
    setForm({ title: book.title, isbn: book.isbn, author: book.author, published_date: book.published_date, available_copies: book.available_copies });
    setEditingId(book.id!);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this book?')) return;
    try {
      await deleteBook(id);
      fetchAll();
    } catch {
      setError('Failed to delete book.');
    }
  };

  const getAuthorName = (id: number) => authors.find(a => a.id === id)?.name || '—';

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Books</h1>
          <p className="page-subtitle">{books.length} book{books.length !== 1 ? 's' : ''} in library</p>
        </div>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); setForm(emptyBook); setEditingId(null); }}>
          {showForm ? '✕ Cancel' : '+ Add Book'}
        </button>
      </div>

      {error && <div className="alert-error">{error} <button onClick={() => setError('')}>✕</button></div>}

      {showForm && (
        <form className="card form-card" onSubmit={handleSubmit}>
          <h2 className="form-title">{editingId ? 'Edit Book' : 'New Book'}</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Title *</label>
              <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Book title" />
            </div>
            <div className="form-group">
              <label>ISBN *</label>
              <input required value={form.isbn} onChange={e => setForm({ ...form, isbn: e.target.value })} placeholder="13-digit ISBN" maxLength={13} />
            </div>
            <div className="form-group">
              <label>Author *</label>
              <select required value={form.author} onChange={e => setForm({ ...form, author: Number(e.target.value) })}>
                <option value={0} disabled>Select author...</option>
                {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Published Date *</label>
              <input required type="date" value={form.published_date} onChange={e => setForm({ ...form, published_date: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Available Copies *</label>
              <input required type="number" min={0} value={form.available_copies} onChange={e => setForm({ ...form, available_copies: Number(e.target.value) })} />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Create'} Book</button>
            <button type="button" className="btn-ghost" onClick={() => { setShowForm(false); setForm(emptyBook); setEditingId(null); }}>Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="loading">Loading books...</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Title</th><th>ISBN</th><th>Author</th><th>Published</th><th>Copies</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {books.length === 0 ? (
                <tr><td colSpan={6} className="empty-row">No books yet. Add one above.</td></tr>
              ) : books.map(b => (
                <tr key={b.id}>
                  <td><strong>{b.title}</strong></td>
                  <td className="mono">{b.isbn}</td>
                  <td>{b.author_name || getAuthorName(b.author)}</td>
                  <td>{b.published_date}</td>
                  <td>
                    <span className={`badge ${b.available_copies > 0 ? 'badge-green' : 'badge-red'}`}>
                      {b.available_copies}
                    </span>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-edit" onClick={() => handleEdit(b)}>Edit</button>
                      <button className="btn-delete" onClick={() => handleDelete(b.id!)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}