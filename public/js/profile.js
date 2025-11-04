const token = localStorage.getItem('token');
if (!token) {
  window.location.href = '/login.html';
}

const welcome = document.getElementById('welcome');
const username = localStorage.getItem('username') || '';
if (username) welcome.textContent = `Hello, ${username}`;

const message = document.getElementById('message');
const form = document.getElementById('profileForm');
const emailEl = document.getElementById('email');
const phoneEl = document.getElementById('phone');
const dobEl = document.getElementById('dob');

document.getElementById('logout').addEventListener('click', () => {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
  window.location.href = '/login.html';
});

async function loadProfile() {
  try {
    const res = await fetch('/api/profile', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to load profile');
    emailEl.value = data.email || '';
    phoneEl.value = data.phone || '';
    if (data.dob) {
      const d = new Date(data.dob);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      dobEl.value = `${yyyy}-${mm}-${dd}`;
    } else {
      dobEl.value = '';
    }
  } catch (err) {
    message.className = 'alert alert-danger';
    message.textContent = err.message;
    message.classList.remove('d-none');
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  message.classList.add('d-none');
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  try {
    const payload = {
      email: emailEl.value.trim(),
      phone: phoneEl.value.trim(),
      dob: dobEl.value ? new Date(dobEl.value).toISOString() : undefined
    };
    const res = await fetch('/api/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Update failed');
    message.className = 'alert alert-success';
    message.textContent = 'Profile saved successfully';
    message.classList.remove('d-none');
  } catch (err) {
    message.className = 'alert alert-danger';
    message.textContent = err.message;
    message.classList.remove('d-none');
  }
});

loadProfile();


