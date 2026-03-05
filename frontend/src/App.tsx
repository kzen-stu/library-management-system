import React, { useState } from 'react';
import './App.css';
import Dashboard from './pages/Dashboard';
import Authors from './pages/Authors';
import Books from './pages/Books';
import Members from './pages/Members';
import Borrowings from './pages/Borrowings';

type Page = 'dashboard' | 'authors' | 'books' | 'members' | 'borrowings';

const navItems: { key: Page; label: string; icon: string }[] = [
  { key: 'dashboard', label: 'Dashboard',  icon: '◈' },
  { key: 'authors',   label: 'Authors',    icon: '✍' },
  { key: 'books',     label: 'Books',      icon: '⊞' },
  { key: 'members',   label: 'Members',    icon: '◉' },
  { key: 'borrowings',label: 'Borrowings', icon: '⤢' },
];

function App() {
  const [page, setPage] = useState<Page>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case 'dashboard':  return <Dashboard />;
      case 'authors':    return <Authors />;
      case 'books':      return <Books />;
      case 'members':    return <Members />;
      case 'borrowings': return <Borrowings />;
    }
  };

  return (
    <div className="app-shell">
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">⊟</div>
          <div>
            <div className="brand-text">Librarium</div>
            <div className="brand-sub">Management System</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Navigation</div>
          {navItems.map(item => (
            <button
              key={item.key}
              className={`nav-item ${page === item.key ? 'active' : ''}`}
              onClick={() => { setPage(item.key); setSidebarOpen(false); }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span>© 2026 Kurt Jasen</span>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <button className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          <span className="topbar-title">
            {navItems.find(n => n.key === page)?.label}
          </span>
        </header>
        <main className="content-area">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;