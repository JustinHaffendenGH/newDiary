const API = 'http://localhost:5000/api';

const registerForm = document.getElementById('registerForm');
const showRegPassword = document.getElementById('showRegPassword');

showRegPassword.addEventListener('change', function() {
    const pwd = document.getElementById('regPassword');
    pwd.type = this.checked ? 'text' : 'password';
});

registerForm.onsubmit = async (e) => {
    e.preventDefault();
    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;
    const res = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    alert(data.message);
    if (res.ok) {
        window.location.href = 'login.html'; // Redirect to login page
    }
};
