import React, { useEffect, useState } from 'react';
import { getAuthors, getBooks, getMembers, getBorrowings } from '../Api';

export default function Dashboard() {
  const [stats, setStats] = useState({ authors: 0, books: 0, members: 0, borrowings: 0, active: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAuthors(), getBooks(), getMembers(), getBorrowings()]).then(([a, b, m, br]) => {
      const active = br.data.filter((x: any) => !x.returned).length;
      setStats({ authors: a.data.length, books: b.data.length, members: m.data.length, borrowings: br.data.length, active });
    }).finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Authors', value: stats.authors, icon: '✍️', color: 'var(--amber)' },
    { label: 'Books', value: stats.books, icon: '📚', color: 'var(--teal)' },
    { label: 'Members', value: stats.members, icon: '👤', color: 'var(--indigo)' },
    { label: 'Active Loans', value: stats.active, icon: '🔖', color: 'var(--rose)' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Library management overview</p>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading stats...</div>
      ) : (
        <div className="stats-grid">
          {cards.map(card => (
            <div className="stat-card" key={card.label} style={{ '--accent': card.color } as any}>
              <div className="stat-icon">{card.icon}</div>
              <div className="stat-value">{card.value}</div>
              <div className="stat-label">{card.label}</div>
            </div>
          ))}
        </div>
      )}

      <div className="dashboard-info card">
        <h2>Quick Guide</h2>
        <ul>
          <li><strong>Authors</strong> — Add authors before adding books.</li>
          <li><strong>Books</strong> — Each book links to an author. Track available copies.</li>
          <li><strong>Members</strong> — Register library members to enable borrowing.</li>
          <li><strong>Borrowings</strong> — Record which member borrowed which book and when.</li>
        </ul>
      </div>
    </div>
  );
}