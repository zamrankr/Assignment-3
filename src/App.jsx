import { useState } from 'react';
import { initialUsers, updateUser } from './data.js';
import { Dashboard, Analytics } from './Dashboard.jsx';
import { Users, EditUser } from './Users.jsx';

export default function App() {
  // The whole application shares this user list.
  const [users, setUsers] = useState(initialUsers);
  const [page, setPage] = useState('Overview');
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState('');
  const [notifications, setNotifications] = useState(["Demo user accounts loaded."]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unread, setUnread] = useState(1);

  function changePage(newPage) {
    setPage(newPage);
    setMessage('');
  }

  function saveUser(updatedUser) {
    setUsers(updateUser(users, updatedUser));
    setSelectedUser(null);
    setMessage(updatedUser.name + " — profile updated.");

    setNotifications([
        updatedUser.name + "'s profile was updated.",
        ...notifications
    ]);

    setUnread(unread + 1);
}

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-inner">
          <div className="brand">
            <span className="brand-line"></span>
            <div>
              <strong>Campus Admin</strong>
              <small>University portal</small>
            </div>
          </div>

          <nav aria-label="Main navigation">
            {['Overview', 'Users', 'Analytics'].map(item => (
              <button
                key={item}
                className={page === item ? 'nav-link selected' : 'nav-link'}
                aria-current={page === item ? 'page' : undefined}
                onClick={() => changePage(item)}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="admin-label">
            <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor"
            strokeWidth="1.5">
            <circle cx="12" cy="7" r="4" />
            <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
            </svg>
            <span>Administrator</span>
          </div>
        </div>
      </header>

      <div className="workspace">
        <div className="notification-bar">
    <button
        className="notification-button"
        aria-label="Notifications"
        onClick={() => {
            setShowNotifications(!showNotifications);
            setUnread(0);
        }}>
        <svg width="22" height="22" viewBox="0 0 24 24"
            fill="none" stroke="currentColor"
            strokeWidth="1.5">
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M10 21h4" />
        </svg>

        {unread > 0 && (
            <span className="notification-count">
                {unread}
            </span>
        )}
    </button>

    {showNotifications && (
        <div className="notification-panel">
            <h3>Notifications</h3>

            {notifications.map((notification, index) => (
                <p key={index}>{notification}</p>
            ))}
        </div>
      )}
        </div>
        <main className="main-content">
          {message && (
            <div className="notice" role="status">
              {message}
              <button onClick={() => setMessage('')} aria-label="Dismiss notification">×</button>
            </div>
          )}

          {/* Display only the selected page. */}
          {page === 'Overview' && (
            <Dashboard
              users={users}
              onEdit={setSelectedUser}
              goToUsers={() => changePage('Users')}
            />
          )}

          {page === 'Users' && <Users users={users} onEdit={setSelectedUser} />}
          {page === 'Analytics' && <Analytics users={users} />}

          <footer>
            <span>Campus Admin / University Portal</span>
            <span>Demo data resets on refresh</span>
          </footer>
        </main>
      </div>

      {/* Open the editing form only after a profile is selected. */}
      {selectedUser && (
        <EditUser
          key={selectedUser.id}
          user={selectedUser}
          users={users}
          onSave={saveUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}
