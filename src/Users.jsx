import { useState } from 'react';
import { roles, accessOptions, filterUsers } from './data.js';

export function Avatar({ user, small = false }) {
  const words = user.name.split(' ');
  const initials = words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '');
  return <span aria-hidden="true" className={'avatar ' + user.color + (small ? ' small' : '')}>{initials}</span>;
}

export function Status({ access }) {
  return (
    <span className={'status ' + access.toLowerCase()}>
      <span className="status-dot" />
      {access}
    </span>
  );
}

export function Users({ users, onEdit }) {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('All');
  const [access, setAccess] = useState('All');
  const filtered = filterUsers(users, search, role, access);

  function clearFilters() {
    setSearch('');
    setRole('All');
    setAccess('All');
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>User management</h1>
          <p>Find an account and manage its information, role or access.</p>
        </div>
      </div>
      <section className="filter-bar" aria-label="Filter users">
        <label className="search-field">
          Search users
          <input type="search" value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Name, email or city" />
        </label>
        <label>
          Role
          <select value={role} onChange={event => setRole(event.target.value)}>
            <option value="All">All roles</option>
            {roles.map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          Access
          <select value={access} onChange={event => setAccess(event.target.value)}>
            <option value="All">All access</option>
            {accessOptions.map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <button className="text-button" onClick={clearFilters}>Clear filters</button>
      </section>

      <p className="result-count">Showing {filtered.length} of {users.length} users</p>

      {filtered.length === 0 && (
        <section className="empty">
          <h2>No users found</h2>
          <p>Try another name or clear your filters.</p>
        </section>
      )}

      <div className="user-grid">
        {filtered.map(user => (
          <UserCard key={user.id} user={user} onEdit={onEdit} />
        ))}
      </div>
    </>
  );
}

function UserCard({ user, onEdit }) {
  return (
    <article className="user-card">
      <div className="card-identity">
        <Avatar user={user} />
        <div className="identity-text">
          <h3>{user.name}</h3>
          <p className="email">{user.email}</p>
        </div>
        <Status access={user.access} />
      </div>
      <dl className="contact-details">
        <div><dt>Role</dt><dd>{user.role}</dd></div>
        <div><dt>City</dt><dd>{user.city}</dd></div>
        <div><dt>Phone</dt><dd>{user.phone}</dd></div>
      </dl>
      <button className="text-button card-action" onClick={() => onEdit(user)}
        aria-label={'View profile of ' + user.name}>
        View profile <span>→</span>
      </button>
    </article>
  );
}

export function EditUser({ user, users, onSave, onClose }) {
  // Make a copy so editing does not change the original until Save.
  const [form, setForm] = useState({ ...user });
  const [error, setError] = useState('');

  function handleChange(event) {
    const field = event.target.name;
    const value = event.target.value;
    setForm({ ...form, [field]: value });
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    const updated = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      phone: form.phone.trim()
    };

    if (!updated.name || !updated.email || !updated.city || !updated.phone) {
      setError('Please enter all required information.');
      return;
    }

    // Do not allow two users to have the same email.
    for (const account of users) {
      if (account.id !== user.id &&
          account.email.toLowerCase() === updated.email.toLowerCase()) {
        setError('This email is already used by another account.');
        return;
      }
    }

    onSave(updated);
  }

  // HTML dialog handles the overlay and keyboard focus.
  function openDialog(dialog) {
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  return (
    <dialog ref={openDialog} className="edit-dialog" aria-labelledby="edit-title"
      onCancel={event => { event.preventDefault(); onClose(); }}>
      <form onSubmit={handleSubmit}>
        <div className="dialog-heading">
          <Avatar user={user} small />
          <div>
            <h2 id="edit-title">Edit user profile</h2>
            <p>Account #{user.id} · Joined {user.joined}</p>
          </div>
          <button type="button" className="close-button"
            aria-label="Close profile" onClick={onClose}>×</button>
        </div>

        <div className="form-grid">
          <label>
            Full name
            <input name="name" value={form.name} onChange={handleChange} required maxLength={60} />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            City
            <input name="city" value={form.city} onChange={handleChange} required maxLength={60} />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" value={form.phone} onChange={handleChange} required maxLength={25} />
          </label>
          <label>
            Role
            <select name="role" value={form.role} onChange={handleChange}>
              {roles.map(role => <option key={role}>{role}</option>)}
            </select>
          </label>
          <label>
            Account access
            <select name="access" value={form.access} onChange={handleChange}>
              {accessOptions.map(access => <option key={access}>{access}</option>)}
            </select>
          </label>
        </div>
        <p className="form-note">Admin manages accounts; Editor edits content; User has basic access. Disabled accounts are marked as blocked in this demo.</p>
        {error && <p className="error-message" role="alert">{error}</p>}
        <div className="dialog-actions">
          <button type="button" className="outline-button" onClick={onClose}>Cancel</button>
          <button type="submit" className="primary-button">Save changes</button>
        </div>
      </form>
    </dialog>
  );
}
