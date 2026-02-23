const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchUsers = async () => {
    const response = await fetch(`${BASE_URL}/users`);
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
};

export const createUser = async (user) => {
    const response = await fetch(`${BASE_URL}/users`, {
        method: 'POST',
        body: JSON.stringify(user),
        headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) throw new Error('Failed to create user');
    return response.json();
};

export const editUser = async (user) => {
    const response = await fetch(`${BASE_URL}/users/${user.id}`, {
        method: 'PUT',
        body: JSON.stringify(user),
        headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) throw new Error('Failed to update user');
    return response.json();
};

export const removeUser = async (id) => {
    const response = await fetch(`${BASE_URL}/users/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete user');
    return id;
};