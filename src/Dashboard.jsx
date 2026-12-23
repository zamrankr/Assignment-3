import { getStats, getMonthlyUsers, roles } from './data.js';
import { Avatar, Status } from './Users.jsx';

export function Dashboard({ users, onEdit, goToUsers }) {
  // These values are calculated from the current user list.
  const stats = getStats(users);
  const metrics = [
    { label: 'Total users', value: stats.total },
    { label: 'Enabled accounts', value: stats.enabled },
    { label: 'Disabled accounts', value: stats.disabled },
    { label: 'Administrators', value: stats.admins }
  ];

  // YYYY-MM-DD format.
  const recent = [...users]
    .sort((a, b) => b.joined.localeCompare(a.joined))
    .slice(0, 4);

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Dashboard overview</h1>
          <p>Account activity and access across the university portal.</p>
        </div>
        <button className="primary-button" onClick={goToUsers}>
          Manage users <span>→</span>
        </button>
      </div>

      <section className="stats-grid" aria-label="User statistics">
        {metrics.map(metric => (
          <article className="stat-card" key={metric.label}>
            <p>{metric.label}</p>
            <strong>{metric.value}</strong>
          </article>
        ))}
      </section>

      <div className="overview-layout">
        <section className="recent-panel">
          <div className="section-heading">
            <h2>Recently registered users</h2>
            <button className="text-button" onClick={goToUsers}>All users →</button>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Access</th>
                  <th>Joined</th>
                  <th>Profile</th>
                </tr>
              </thead>
              <tbody>
                {recent.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div className="person">
                        <Avatar user={user} small />
                        <div>
                          <strong>{user.name}</strong>
                          <span>{user.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>{user.role}</td>
                    <td><Status access={user.access} /></td>
                    <td>{user.joined}</td>
                    <td>
                      <button className="text-button" onClick={() => onEdit(user)}
                        aria-label={'View profile of ' + user.name}>View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="table-note">Showing the latest {recent.length} registrations.</p>
        </section>

        <aside className="overview-charts" aria-label="Account activity">
          <RegistrationChart users={users} />
          <AccessChart users={users} />
        </aside>
      </div>
    </>
  );
}

// The bar heights are calculated in JavaScript and drawn using CSS.
function RegistrationChart({ users }) {
  const months = getMonthlyUsers(users);
  const highest = Math.max(4, ...months.map(month => month.count));

  return (
    <section className="chart-panel">
      <h2>User registrations</h2>
      <p className="muted">July–December 2026</p>
      <div className="bar-chart" aria-label="Monthly user registrations">
        {months.map(month => (
          <div className="bar-column" key={month.month}>
            <div className="bar-track">
              <div className="bar-fill" style={{ height: (month.count / highest * 100) + '%' }}>
                <span>{month.count}</span>
              </div>
            </div>
            <span className="bar-label">{month.month}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function AccessChart({ users }) {
  const stats = getStats(users);
  const percent = stats.total === 0 ? 0 : stats.enabled / stats.total * 100;

  return (
    <section className="chart-panel">
      <h2>Account access</h2>
      <p className="muted">Current access distribution</p>
      <div className="access-summary">
        <strong>{Math.round(percent)}%</strong>
        <span>of accounts enabled</span>
      </div>
      <div className="access-track" role="img"
        aria-label={stats.enabled + ' enabled, ' + stats.disabled + ' disabled'}>
        <div className="access-segment" style={{ width: percent + '%' }} />
      </div>
      <div className="legend">
        <span><i className="legend-dot access-enabled" />Enabled <b>{stats.enabled}</b></span>
        <span><i className="legend-dot access-disabled" />Disabled <b>{stats.disabled}</b></span>
      </div>
    </section>
  );
}

export function Analytics({ users }) {
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>User analytics</h1>
          <p>Registration trends and account distribution.</p>
        </div>
      </div>

      <div className="chart-grid">
        <RegistrationChart users={users} />
        <AccessChart users={users} />
      </div>

      <section className="chart-panel role-chart">
        <h2>User roles</h2>
        <p className="muted">Number of accounts by assigned role</p>
        {roles.map(role => {
          const count = users.filter(user => user.role === role).length;
          const percent = users.length === 0 ? 0 : count / users.length * 100;

          return (
            <div className="role-row" key={role}>
              <span>{role}</span>
              <div className="role-track">
                <div style={{ width: percent + '%' }} />
              </div>
              <strong>{count}</strong>
            </div>
          );
        })}
      </section>
    </>
  );
}
