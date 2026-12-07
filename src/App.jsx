import { useState } from 'react'
import {
  Activity,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Users,
} from 'lucide-react'
import './App.css'

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Analytics', icon: Activity },
  { label: 'Customers', icon: Users },
  { label: 'Products', icon: ShoppingBag },
  { label: 'Orders', icon: ShoppingCart },
]

const sales = [
  { month: 'Jan', value: 38 },
  { month: 'Feb', value: 52 },
  { month: 'Mar', value: 44 },
  { month: 'Apr', value: 68 },
  { month: 'May', value: 58 },
  { month: 'Jun', value: 76 },
  { month: 'Jul', value: 63 },
  { month: 'Aug', value: 82 },
  { month: 'Sep', value: 71 },
  { month: 'Oct', value: 92 },
  { month: 'Nov', value: 78 },
  { month: 'Dec', value: 88 },
]

const orders = [
  { id: '#ORD-7821', customer: 'Olivia Martin', product: 'Premium Headphones', date: 'Dec 07, 2026', amount: '$249.00', status: 'Completed', initials: 'OM', color: 'purple' },
  { id: '#ORD-7820', customer: 'Jackson Lee', product: 'Smart Watch Series 8', date: 'Dec 07, 2026', amount: '$399.00', status: 'Processing', initials: 'JL', color: 'blue' },
  { id: '#ORD-7819', customer: 'Sophia Brown', product: 'Wireless Keyboard', date: 'Dec 06, 2026', amount: '$129.00', status: 'Completed', initials: 'SB', color: 'orange' },
  { id: '#ORD-7818', customer: 'Noah Williams', product: 'USB-C Dock', date: 'Dec 06, 2026', amount: '$189.00', status: 'Pending', initials: 'NW', color: 'green' },
]

function App() {
  const [active, setActive] = useState('Overview')
  const [period, setPeriod] = useState('This month')

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><span /></div>
          <span>Aman<span className="brand-accent">.</span></span>
        </div>

        <nav className="nav-list" aria-label="Main navigation">
          <p className="nav-label">Workspace</p>
          {navItems.map(({ label, icon: Icon }) => (
            <button
              className={`nav-item ${active === label ? 'active' : ''}`}
              key={label}
              onClick={() => setActive(label)}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item"><Settings size={19} strokeWidth={1.8} /><span>Settings</span></button>
          <button className="nav-item logout"><LogOut size={19} strokeWidth={1.8} /><span>Log out</span></button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="search-box">
            <Search size={18} />
            <input aria-label="Search" placeholder="Search anything..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Notifications">
              <Bell size={20} />
              <span className="notification-dot" />
            </button>
            <div className="profile">
              <div className="avatar">A</div>
              <div className="profile-copy">
                <strong>Alex Morgan</strong>
                <span>Administrator</span>
              </div>
              <ChevronDown size={16} />
            </div>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">Monday, December 7</p>
              <h1>Good morning, Alex</h1>
            </div>
            <button className="period-button" onClick={() => setPeriod(period === 'This month' ? 'Last month' : 'This month')}>
              {period}
              <ChevronDown size={16} />
            </button>
          </div>

          <section className="metrics-grid">
            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-icon mint"><CircleDollarSign size={20} /></span>
                <span className="change positive">+12.5%</span>
              </div>
              <p>Total revenue</p>
              <h2>$48,250</h2>
              <span className="metric-note">vs. $42,890 last month</span>
            </article>
            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-icon lavender"><ShoppingCart size={20} /></span>
                <span className="change positive">+8.2%</span>
              </div>
              <p>Total orders</p>
              <h2>1,284</h2>
              <span className="metric-note">vs. 1,187 last month</span>
            </article>
            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-icon peach"><Users size={20} /></span>
                <span className="change positive">+5.7%</span>
              </div>
              <p>New customers</p>
              <h2>892</h2>
              <span className="metric-note">vs. 844 last month</span>
            </article>
            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-icon blue"><Activity size={20} /></span>
                <span className="change negative">-2.1%</span>
              </div>
              <p>Conversion rate</p>
              <h2>3.62%</h2>
              <span className="metric-note">vs. 3.70% last month</span>
            </article>
          </section>

          <section className="charts-grid">
            <article className="panel revenue-panel">
              <div className="panel-heading">
                <div>
                  <h3>Revenue overview</h3>
                  <p>Monthly revenue performance</p>
                </div>
                <button className="dots-button" aria-label="More options">•••</button>
              </div>
              <div className="chart-summary">
                <strong>$48,250</strong>
                <span className="change positive">+12.5%</span>
              </div>
              <div className="bar-chart" aria-label="Monthly revenue bar chart">
                {sales.map((item) => (
                  <div className="bar-column" key={item.month}>
                    <div className="bar-track">
                      <div className={`bar ${item.month === 'Oct' ? 'highlight' : ''}`} style={{ height: `${item.value}%` }}>
                        {item.month === 'Oct' && <span className="bar-tooltip">$8,420</span>}
                      </div>
                    </div>
                    <span>{item.month}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel sales-panel">
              <div className="panel-heading">
                <div>
                  <h3>Sales by category</h3>
                  <p>Distribution of sales</p>
                </div>
                <button className="dots-button" aria-label="More options">•••</button>
              </div>
              <div className="donut-wrap">
                <div className="donut">
                  <div className="donut-center">
                    <strong>$48.2k</strong>
                    <span>Total sales</span>
                  </div>
                </div>
              </div>
              <div className="legend">
                <div><span className="legend-dot lavender-dot" />Electronics <strong>42%</strong></div>
                <div><span className="legend-dot green-dot" />Fashion <strong>28%</strong></div>
                <div><span className="legend-dot orange-dot" />Home <strong>18%</strong></div>
                <div><span className="legend-dot gray-dot" />Others <strong>12%</strong></div>
              </div>
            </article>
          </section>

          <section className="panel orders-panel">
            <div className="panel-heading">
              <div>
                <h3>Recent orders</h3>
                <p>Latest customer transactions</p>
              </div>
              <button className="view-button">View all <ChevronRight size={15} /></button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td><strong>{order.id}</strong></td>
                      <td>
                        <div className="customer">
                          <span className={`customer-avatar ${order.color}`}>{order.initials}</span>
                          <strong>{order.customer}</strong>
                        </div>
                      </td>
                      <td>{order.product}</td>
                      <td>{order.date}</td>
                      <td><strong>{order.amount}</strong></td>
                      <td><span className={`status ${order.status.toLowerCase()}`}>{order.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              <span>Showing 1–4 of 48 orders</span>
              <div>
                <button aria-label="Previous page"><ChevronLeft size={16} /></button>
                <button aria-label="Next page"><ChevronRight size={16} /></button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
