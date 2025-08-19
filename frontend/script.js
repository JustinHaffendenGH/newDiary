const API = 'http://localhost:5000/api';
let token = '';

const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const entryForm = document.getElementById('entryForm');
const entriesList = document.getElementById('entries');
const diaryDiv = document.getElementById('diary');
const authDiv = document.getElementById('auth');
const logoutBtn = document.getElementById('logoutBtn');



const showRegPassword = document.getElementById('showRegPassword');
if (showRegPassword) {
    showRegPassword.addEventListener('change', function() {
        const pwd = document.getElementById('regPassword');
        pwd.type = this.checked ? 'text' : 'password';
    });
}

const showLoginPassword = document.getElementById('showLoginPassword');
if (showLoginPassword) {
    showLoginPassword.addEventListener('change', function() {
        const pwd = document.getElementById('loginPassword');
        pwd.type = this.checked ? 'text' : 'password';
    });
}

if (registerForm) {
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
    };
}

if (loginForm) {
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
        authDiv.style.display = 'none';
        diaryDiv.style.display = 'block';
        loadEntries();
    } else {
        alert(data.message);

    }
};
}

entryForm.onsubmit = async (e) => {
    e.preventDefault();
    const title = document.getElementById('entryTitle').value;
    const content = document.getElementById('entryContent').value;
    const res = await fetch(`${API}/diary`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title, content })
    });
    if (res.ok) {
        loadEntries();
        entryForm.reset();
    }
};

async function loadEntries() {
    const res = await fetch(`${API}/diary`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const entries = await res.json();
    entriesList.innerHTML = '';
    entries.forEach(entry => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${entry.title}</strong><br>${entry.content}<br><button onclick="deleteEntry('${entry._id}')">Delete</button>`;
        entriesList.appendChild(li);
    });
}

window.deleteEntry = async (id) => {
    await fetch(`${API}/diary/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    loadEntries();
};

if (logoutBtn) {
    logoutBtn.onclick = () => {
        token = '';
        window.location.href = 'login.html';
    };
}
