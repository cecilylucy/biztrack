
import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../services/api';
import '../App.css';

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('biztrack_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await apiRequest('dashboard/');
      setDashboard(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadDashboard();
    }
  }, [user, loadDashboard]);

  async function handleLogout() {
    try {
      await apiRequest('auth/logout/', {
        method: 'POST',
      });
    } catch {
      // Clear the local session even if the server request fails.
    }

    localStorage.removeItem('biztrack_token');
    localStorage.removeItem('biztrack_user');

    setUser(null);
    setDashboard(null);
    setError('');
  }

  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      maximumFractionDigits: 2,
    }).format(Number(amount || 0));
  }

  if (!user) {
    return (
      <main className="auth-page">
        <section className="auth-brand">
          <div className="brand-content">
            <div className="brand-mark">B</div>
            <h1>BizTrack</h1>
            <p>
              Manage your business. Track your growth.
              Make smarter decisions.
            </p>
            <div className="brand-features">
              <p>✓ Track sales and expenses</p>
              <p>✓ Manage products and inventory</p>
              <p>✓ Monitor business performance</p>
            </div>
          </div>
          <span className="brand-footer">
            Business management made simpler.
          </span>
        </section>

        <section className="auth-form-section">
          <div className="auth-form-container">
            <h2>You're logged out</h2>
            <p className="form-subtitle">
              Please sign in again to access your dashboard.
            </p>
            <p>
              Your existing login and registration screens will be
              restored in our next authentication improvement.
            </p>
          </div>
        </section>
      </main>
    );
  }

  const summaryCards = [
    {
      title: 'Total Sales',
      value: formatCurrency(dashboard?.total_sales),
      icon: '↗',
      description: 'Revenue recorded',
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(dashboard?.total_expenses),
      icon: '↘',
      description: 'Business expenses',
    },
    {
      title: 'Net Difference',
      value: formatCurrency(dashboard?.profit),
      icon: '◈',
      description: 'Sales minus expenses',
    },
    {
      title: 'Transactions',
      value: dashboard?.total_transactions ?? 0,
      icon: '▤',
      description: 'Recorded sales',
    },
  ];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">B</div>
          <span>BizTrack</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <button className="nav-item active">
            <span>▦</span> Dashboard
          </button>
          <button className="nav-item" disabled>
            <span>▣</span> Products
          </button>
          <button className="nav-item" disabled>
            <span>◫</span> Categories
          </button>
          <button className="nav-item" disabled>
            <span>↗</span> Sales
          </button>
          <button className="nav-item" disabled>
            <span>↘</span> Expenses
          </button>
          <button className="nav-item" disabled>
            <span>▤</span> Reports
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-mini">
            <div className="avatar">
              {(user.username || 'U').charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user.username}</strong>
              <span>Business owner</span>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            ↪ Log out
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">BUSINESS OVERVIEW</p>
            <h1>Dashboard</h1>
            <p className="header-subtitle">
              Here's what's happening with your business.
            </p>
          </div>

          <button
            className="refresh-button"
            onClick={loadDashboard}
            disabled={loading}
          >
            ↻ {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </header>

        {error && (
          <div className="dashboard-error">
            <span>{error}</span>
            <button onClick={loadDashboard}>Try again</button>
          </div>
        )}

        <section className="summary-grid">
          {summaryCards.map((card) => (
            <article className="summary-card" key={card.title}>
              <div className="summary-card-top">
                <span>{card.title}</span>
                <span className="summary-icon">{card.icon}</span>
              </div>

              <h2>
                {loading && !dashboard ? '...' : card.value}
              </h2>

              <p>{card.description}</p>
            </article>
          ))}
        </section>

        <section className="inventory-overview">
          <div className="section-heading">
            <div>
              <h2>Inventory overview</h2>
              <p>Keep track of your products and stock levels.</p>
            </div>
          </div>

          <div className="inventory-grid">
            <article className="inventory-card">
              <span className="inventory-icon">▣</span>
              <div>
                <p>Total products</p>
                <h2>
                  {loading && !dashboard
                    ? '...'
                    : dashboard?.total_products ?? 0}
                </h2>
              </div>
            </article>

            <article className="inventory-card warning-card">
              <span className="inventory-icon">!</span>
              <div>
                <p>Low-stock products</p>
                <h2>
                  {loading && !dashboard
                    ? '...'
                    : dashboard?.low_stock_count ?? 0}
                </h2>
              </div>
            </article>
          </div>
        </section>

        <section className="stock-section">
          <div className="section-heading">
            <div>
              <h2>Low-stock alerts</h2>
              <p>Products that may need restocking.</p>
            </div>
            <span className="stock-count">
              {dashboard?.low_stock_count ?? 0} products
            </span>
          </div>

          <div className="table-wrapper">
            <table className="stock-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Available quantity</th>
                  <th>Low-stock threshold</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {dashboard?.low_stock_products?.length > 0 ? (
                  dashboard.low_stock_products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>{product.quantity}</td>
                      <td>{product.low_stock_threshold}</td>
                      <td>
                        <span className="stock-badge">
                          Low stock
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="empty-state">
                      {loading
                        ? 'Loading inventory...'
                        : 'No low-stock products. Your inventory looks good!'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="dashboard-footer">
          BizTrack · Business management made simpler.
        </footer>
      </main>
    </div>
  );
}

export default App;
