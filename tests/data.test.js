import test from 'node:test';
import assert from 'node:assert/strict';
import { initialUsers, getStats, filterUsers, updateUser, getMonthlyUsers } from '../src/data.js';

test('counts initial users, access and administrators', () => {
  assert.deepEqual(getStats(initialUsers), { total: 8, enabled: 6, disabled: 2, admins: 1 });
});

test('search and role/access filters work together', () => {
  assert.equal(filterUsers(initialUsers, 'LAHORE', 'Admin', 'Enabled')[0].name, 'Ali Ahmed');
  assert.equal(filterUsers(initialUsers, '', 'All', 'Disabled').length, 2);
  assert.equal(filterUsers(initialUsers, 'no match', 'All', 'All').length, 0);
});

test('editing information, role and access updates statistics without mutating original data', () => {
  const updated = { ...initialUsers[0], name: 'Ali Khan', email: 'new@example.com', role: 'User', access: 'Disabled' };
  const users = updateUser(initialUsers, updated);
  assert.equal(users[0].name, 'Ali Khan');
  assert.equal(users[0].email, 'new@example.com');
  assert.equal(initialUsers[0].name, 'Ali Ahmed');
  assert.deepEqual(getStats(users), { total: 8, enabled: 5, disabled: 3, admins: 0 });
  assert.equal(getStats(JSON.parse(JSON.stringify(users))).disabled, 3);
});

test('registration chart counts all sample records', () => {
  assert.deepEqual(getMonthlyUsers(initialUsers).map(item => item.count), [1, 1, 2, 1, 2, 1]);
});
