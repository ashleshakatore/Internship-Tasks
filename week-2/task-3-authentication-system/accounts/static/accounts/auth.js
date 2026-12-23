const API = '/api/auth/';
const $ = (selector) => document.querySelector(selector);
const page = document.body.dataset.page;

// Tokens live in localStorage (see README "Security notes" for the trade-off)
const tokens = {
  get access() { return localStorage.getItem('access'); },
  get refresh() { return localStorage.getItem('refresh'); },
  save(data) {
    localStorage.setItem('access', data.access);
    if (data.refresh) localStorage.setItem('refresh', data.refresh);
  },
  clear() { localStorage.removeItem('access'); localStorage.removeItem('refresh'); },
};

async function api(path, method = 'GET', body, withAuth = false) {
  const headers = { 'Content-Type': 'application/json' };
  if (withAuth && tokens.access) headers.Authorization = `Bearer ${tokens.access}`;
  try {
    const response = await fetch(API + path, { method, headers, body: body && JSON.stringify(body) });
    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
  } catch {
    return { ok: false, status: 0, data: { detail: 'Cannot reach the server. Please try again.' } };
  }
}

// Turns {field: ["msg"]} or {detail: "msg"} into readable text
function errorText(data) {
  if (data.detail) return data.detail;
  return Object.entries(data).map(([field, msgs]) => `${field}: ${[msgs].flat().join(' ')}`).join('\n') || 'Something went wrong.';
}

function setMessage(text, isError = true) {
  const box = $('#message');
  box.textContent = text;
  box.classList.toggle('error', isError);
  box.style.whiteSpace = 'pre-line';
}

function handleForm(selector, path, onSuccess) {
  const form = $(selector);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(form));
    $('#submit-btn').disabled = true;
    setMessage('');
    const result = await api(path, 'POST', body);
    $('#submit-btn').disabled = false;
    if (result.ok) onSuccess(result.data);
    else setMessage(errorText(result.data));
  });
}

async function refreshAccess() {
  if (!tokens.refresh) return false;
  const result = await api('token/refresh/', 'POST', { refresh: tokens.refresh });
  if (!result.ok) return false;
  tokens.save(result.data);
  return true;
}

async function loadProfile() {
  let result = await api('profile/', 'GET', null, true);
  if (result.status === 401 && await refreshAccess()) result = await api('profile/', 'GET', null, true);
  if (!result.ok) { tokens.clear(); location.replace('/login/'); return; }
  $('#p-username').textContent = result.data.username;
  $('#p-email').textContent = result.data.email;
  $('#p-joined').textContent = new Date(result.data.date_joined).toLocaleDateString('en-IN', { dateStyle: 'long' });
  $('#profile').hidden = false;
  setMessage('');
}

if (page === 'register') {
  handleForm('#register-form', 'register/', () => location.assign('/login/?registered=1'));
}

if (page === 'login') {
  if (tokens.access) location.replace('/dashboard/');
  if (new URLSearchParams(location.search).has('registered')) setMessage('Account created. Please log in.', false);
  handleForm('#login-form', 'login/', (data) => { tokens.save(data); location.assign('/dashboard/'); });
}

if (page === 'dashboard') {
  if (!tokens.access) location.replace('/login/');
  else loadProfile();
  $('#logout-btn').addEventListener('click', async () => {
    await api('logout/', 'POST', { refresh: tokens.refresh }, true);  // blacklists the refresh token
    tokens.clear();
    location.assign('/login/');
  });
}