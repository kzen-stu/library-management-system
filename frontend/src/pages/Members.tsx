import React, { useEffect, useState } from 'react';
import { getMembers, createMember, updateMember, deleteMember } from '../Api';
import { Member } from '../Types';

const emptyMember: Member = { first_name: '', last_name: '', email: '' };

export default function Members() {
  const [members, setMembers] = useState<Member[]>([]);
  const [form, setForm] = useState<Member>(emptyMember);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMembers = async () => {
    try {
      const res = await getMembers();
      setMembers(res.data);
    } catch {
      setError('Failed to load members.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMembers(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId !== null) {
        await updateMember(editingId, form);
      } else {
        await createMember(form);
      }
      setForm(emptyMember);
      setEditingId(null);
      setShowForm(false);
      fetchMembers();
    } catch {
      setError('Failed to save member.');
    }
  };

  const handleEdit = (m: Member) => {
    setForm({ first_name: m.first_name, last_name: m.last_name, email: m.email });
    setEditingId(m.id!);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this member?')) return;
    try {
      await deleteMember(id);
      fetchMembers();
    } catch {
      setError('Failed to delete member.');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Members</h1>
          <p className="page-subtitle">{members.length} registered member{members.length !== 1 ? 's' : ''}</p>
        </div>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); setForm(emptyMember); setEditingId(null); }}>
          {showForm ? '✕ Cancel' : '+ Add Member'}
        </button>
      </div>

      {error && <div className="alert-error">{error} <button onClick={() => setError('')}>✕</button></div>}

      {showForm && (
        <form className="card form-card" onSubmit={handleSubmit}>
          <h2 className="form-title">{editingId ? 'Edit Member' : 'New Member'}</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>First Name *</label>
              <input required value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} placeholder="First name" />
            </div>
            <div className="form-group">
              <label>Last Name *</label>
              <input required value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} placeholder="Last name" />
            </div>
            <div className="form-group full-width">
              <label>Email *</label>
              <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Create'} Member</button>
            <button type="button" className="btn-ghost" onClick={() => { setShowForm(false); setForm(emptyMember); setEditingId(null); }}>Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="loading">Loading members...</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>Member Since</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {members.length === 0 ? (
                <tr><td colSpan={4} className="empty-row">No members yet. Add one above.</td></tr>
              ) : members.map(m => (
                <tr key={m.id}>
                  <td><strong>{m.first_name} {m.last_name}</strong></td>
                  <td>{m.email}</td>
                  <td>{m.membership_date || <span className="muted">—</span>}</td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-edit" onClick={() => handleEdit(m)}>Edit</button>
                      <button className="btn-delete" onClick={() => handleDelete(m.id!)}>Delete</button>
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