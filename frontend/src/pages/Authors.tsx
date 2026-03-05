import React, { useEffect, useState } from 'react';
import { getAuthors, createAuthor, updateAuthor, deleteAuthor } from '../Api';
import { Author } from '../Types';

const emptyAuthor: Author = { name: '', email: '', bio: '' };

export default function Authors() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [form, setForm] = useState<Author>(emptyAuthor);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAuthors = async () => {
    try {
      const res = await getAuthors();
      setAuthors(res.data);
    } catch {
      setError('Failed to load authors.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAuthors(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId !== null) {
        await updateAuthor(editingId, form);
      } else {
        await createAuthor(form);
      }
      setForm(emptyAuthor);
      setEditingId(null);
      setShowForm(false);
      fetchAuthors();
    } catch {
      setError('Failed to save author.');
    }
  };

  const handleEdit = (author: Author) => {
    setForm({ name: author.name, email: author.email, bio: author.bio || '' });
    setEditingId(author.id!);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this author?')) return;
    try {
      await deleteAuthor(id);
      fetchAuthors();
    } catch {
      setError('Failed to delete author.');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Authors</h1>
          <p className="page-subtitle">{authors.length} author{authors.length !== 1 ? 's' : ''} in collection</p>
        </div>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); setForm(emptyAuthor); setEditingId(null); }}>
          {showForm ? '✕ Cancel' : '+ Add Author'}
        </button>
      </div>

      {error && <div className="alert-error">{error} <button onClick={() => setError('')}>✕</button></div>}

      {showForm && (
        <form className="card form-card" onSubmit={handleSubmit}>
          <h2 className="form-title">{editingId ? 'Edit Author' : 'New Author'}</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Name *</label>
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" />
            </div>
            <div className="form-group full-width">
              <label>Bio</label>
              <textarea rows={3} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="Short biography..." />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Create'} Author</button>
            <button type="button" className="btn-ghost" onClick={() => { setShowForm(false); setForm(emptyAuthor); setEditingId(null); }}>Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="loading">Loading authors...</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>Bio</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {authors.length === 0 ? (
                <tr><td colSpan={4} className="empty-row">No authors yet. Add one above.</td></tr>
              ) : authors.map(a => (
                <tr key={a.id}>
                  <td><strong>{a.name}</strong></td>
                  <td>{a.email}</td>
                  <td className="bio-cell">{a.bio || <span className="muted">—</span>}</td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-edit" onClick={() => handleEdit(a)}>Edit</button>
                      <button className="btn-delete" onClick={() => handleDelete(a.id!)}>Delete</button>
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