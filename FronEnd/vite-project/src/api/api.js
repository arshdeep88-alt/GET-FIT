const API_BASE = 'http://localhost:8080/api';

const api = {
    register: (data) => fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
    login: (data) => fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),

    getProfile: (userId) => fetch(`${API_BASE}/users/${userId}`),
    updateProfile: (userId, data) => fetch(`${API_BASE}/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),

    createDietPlan: (data) => fetch(`${API_BASE}/diet-plans`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
    getDietPlans: (userId) => fetch(`${API_BASE}/diet-plans/user/${userId}`),
    updateDietPlan: (id, data) => fetch(`${API_BASE}/diet-plans/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
    deleteDietPlan: (id) => fetch(`${API_BASE}/diet-plans/${id}`, { method: 'DELETE' }),

    getAllUsers: () => fetch(`${API_BASE}/admin/users`),
    deleteUser: (id) => fetch(`${API_BASE}/admin/users/${id}`, { method: 'DELETE' })
};

export default api;