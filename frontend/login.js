const API = 'http://localhost:5000/api';
let token = '';

const loginForm = document.getElementById('loginForm');
// Removed show password logic

loginForm.onsubmit = async (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.token) {
        token = data.token;
        window.location.href = 'index.html'; // Redirect to diary page
    } else {
        alert(data.message);
    }
};
