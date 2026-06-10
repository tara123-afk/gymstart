const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || 'Something went wrong');
  return data;
}

export const api = {
  signup: (full_name, email, password) =>
    request('/signup', {
      method: 'POST',
      body: JSON.stringify({ full_name, email, password }),
    }),

  login: (email, password) =>
    request('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  savePlan: (user_id, goal, days_per_week, plan_json) =>
    request('/plans', {
      method: 'POST',
      body: JSON.stringify({ user_id, goal, days_per_week, plan_json }),
    }),

  getPlan: (user_id) =>
    request(`/plans/${user_id}`),
};
