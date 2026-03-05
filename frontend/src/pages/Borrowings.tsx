import React, { useEffect, useState } from 'react';
import { getBorrowings, createBorrowing, updateBorrowing, deleteBorrowing, getMembers, getBooks } from '../Api';
import { Borrowing, Member, Book } from '../Types';

const today = new Date().toISOString().split('T')[0];
const emptyBorrowing: Borrowing = { member: 0, book: 0, borrow_date: today, return_date: '', returned: false };

export default function Borrowings() {
  const [borrowings, setBorrowings] = useState<Borrowing[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [form, setForm] = useState<Borrowing>(emptyBorrowing);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAll = async () => {
    try {
      const [brRes, mRes, bRes] = await Promise.all([getBorrowings(), getMembers(), getBooks()]);
      setBorrowings(brRes.data);
      setMembers(mRes.data);
      setBooks(bRes.data);
    } catch {
      setError('Failed to load borrowings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId !== null) {
        await updateBorrowing(editingId, form);
      } else {
        await createBorrowing(form);
      }
      setForm(emptyBorrowing);
      setEditingId(null);
      setShowForm(false);
      fetchAll();
    } catch {
      setError('Failed to save borrowing.');
    }
  };

  const handleEdit = (b: Borrowing) => {
    setForm({ member: b.member, book: b.book, borrow_date: b.borrow_date, return_date: b.return_date || '', returned: b.returned || false });
    setEditingId(b.id!);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this borrowing record?')) return;
    try {
      await deleteBorrowing(id);
      fetchAll();
    } catch {
      setError('Failed to delete borrowing.');
    }
  };

  const getMemberName = (id: number) => {
    const m = members.find(m => m.id === id);
    return m ? `${m.first_name} ${m.last_name}` : '—';
  };
  const getBookTitle = (id: number) => books.find(b => b.id === id)?.title || '—';

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Borrowings</h1>
          <p className="page-subtitle">{borrowings.length} borrowing record{borrowings.length !== 1 ? 's' : ''}</p>
        </div>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); setForm(emptyBorrowing); setEditingId(null); }}>
          {showForm ? '✕ Cancel' : '+ Add Borrowing'}
        </button>
      </div>

      {error && <div className="alert-error">{error} <button onClick={() => setError('')}>✕</button></div>}

      {showForm && (
        <form className="card form-card" onSubmit={handleSubmit}>
          <h2 className="form-title">{editingId ? 'Edit Borrowing' : 'New Borrowing'}</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Member *</label>
              <select required value={form.member} onChange={e => setForm({ ...form, member: Number(e.target.value) })}>
                <option value={0} disabled>Select member...</option>
                {members.map(m => <option key={m.id} value={m.id}>{m.first_name} {m.last_name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Book *</label>
              <select required value={form.book} onChange={e => setForm({ ...form, book: Number(e.target.value) })}>
                <option value={0} disabled>Select book...</option>
                {books.map(b => <option key={b.id} value={b.id}>{b.title}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Borrow Date *</label>
              <input required type="date" value={form.borrow_date} onChange={e => setForm({ ...form, borrow_date: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Return Date</label>
              <input type="date" value={form.return_date} onChange={e => setForm({ ...form, return_date: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="checkbox-label">
                <input type="checkbox" checked={form.returned} onChange={e => setForm({ ...form, returned: e.target.checked })} />
                <span>Returned</span>
              </label>
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Create'} Borrowing</button>
            <button type="button" className="btn-ghost" onClick={() => { setShowForm(false); setForm(emptyBorrowing); setEditingId(null); }}>Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="loading">Loading borrowings...</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Member</th><th>Book</th><th>Borrowed</th><th>Return Date</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {borrowings.length === 0 ? (
                <tr><td colSpan={6} className="empty-row">No borrowings yet. Add one above.</td></tr>
              ) : borrowings.map(b => (
                <tr key={b.id}>
                  <td><strong>{b.member_name || getMemberName(b.member)}</strong></td>
                  <td>{b.book_title || getBookTitle(b.book)}</td>
                  <td>{b.borrow_date}</td>
                  <td>{b.return_date || <span className="muted">—</span>}</td>
                  <td>
                    <span className={`badge ${b.returned ? 'badge-green' : 'badge-amber'}`}>
                      {b.returned ? 'Returned' : 'Active'}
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