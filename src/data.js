// All records are dummy. Dates are used to calculate the chart.
export const initialUsers = [
  { id: 1, name: 'Zamran Khan', email: 'zamrankhan49@gmail.com', city: 'Lahore', phone: '0300-0000001', role: 'Admin', access: 'Enabled', joined: '2026-07-05', color: 'sage' },
  { id: 2, name: 'Hashim Hameed', email: 'hashim@gmail.com', city: 'Islamabad', phone: '0300-0000002', role: 'Editor', access: 'Enabled', joined: '2026-08-12', color: 'peach' },
  { id: 3, name: 'Hassan Amir', email: 'hassan@gmail.com', city: 'Karachi', phone: '0300-0000003', role: 'User', access: 'Enabled', joined: '2026-09-03', color: 'blue' },
  { id: 4, name: 'Ryan Farouk', email: 'ryan@gmail.com', city: 'Lahore', phone: '0300-0000004', role: 'User', access: 'Disabled', joined: '2026-09-21', color: 'lilac' },
  { id: 5, name: 'Ali Khan', email: 'ali.khan@gmail.com', city: 'Rawalpindi', phone: '0300-0000005', role: 'User', access: 'Enabled', joined: '2026-10-10', color: 'peach' },
  { id: 6, name: 'Ali Akbar', email: 'ali.akbar@gmail.com', city: 'Multan', phone: '0300-0000006', role: 'Editor', access: 'Enabled', joined: '2026-11-15', color: 'sage' },
  { id: 7, name: 'Ayan Khan', email: 'ayan@gmail.com', city: 'Faisalabad', phone: '0300-0000007', role: 'User', access: 'Disabled', joined: '2026-11-20', color: 'lilac' },
  { id: 8, name: 'Haseeb Khan', email: 'haseeb@gmail.com', city: 'Peshawar', phone: '0300-0000008', role: 'User', access: 'Enabled', joined: '2026-12-08', color: 'blue' }
];

export const roles = ['Admin', 'Editor', 'User'];
export const accessOptions = ['Enabled', 'Disabled'];

// Count accounts by role and access.
export function getStats(users) {
  const enabled = users.filter(user => user.access === 'Enabled').length;
  const admins = users.filter(user => user.role === 'Admin').length;

  return {
    total: users.length,
    enabled: enabled,
    disabled: users.length - enabled,
    admins: admins
  };
}

// Search by name, email or city and combine the two dropdown filters.
export function filterUsers(users, search, role, access) {
  const query = search.trim().toLowerCase();

  return users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.city.toLowerCase().includes(query);

    const matchesRole = role === 'All' || user.role === role;
    const matchesAccess = access === 'All' || user.access === access;

    return matchesSearch && matchesRole && matchesAccess;
  });
}

// Replace only the user with the matching ID.
export function updateUser(users, updated) {
  return users.map(user => {
    if (user.id === updated.id) {
      return updated;
    }
    return user;
  });
}

// Count the users who joined in each month of the demonstration period.
export function getMonthlyUsers(users) {
  const months = [
    { month: 'Jul', date: '2026-07' },
    { month: 'Aug', date: '2026-08' },
    { month: 'Sep', date: '2026-09' },
    { month: 'Oct', date: '2026-10' },
    { month: 'Nov', date: '2026-11' },
    { month: 'Dec', date: '2026-12' }
  ];

  return months.map(item => {
    const count = users.filter(user => user.joined.startsWith(item.date)).length;
    return { month: item.month, count: count };
  });
}
