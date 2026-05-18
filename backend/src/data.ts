export let users = [
  { id: '1', name: 'Admin User', email: 'admin@test.com', role: 'admin', password: 'password' },
  { id: '2', name: 'Demo User', email: 'demo@test.com', role: 'user', password: 'password' },
];

export let projects = [
  { id: '1', name: 'Website Redesign', status: 'In Progress', dueDate: '2026-06-01' },
  { id: '2', name: 'Mobile App Launch', status: 'Planning', dueDate: '2026-08-15' },
];

export let tasks = [
  { id: '101', projectId: '1', title: 'Design Mockups', status: 'TODO' },
  { id: '102', projectId: '1', title: 'Setup Repo', status: 'IN_PROGRESS' },
  { id: '103', projectId: '2', title: 'Market Research', status: 'DONE' },
];
