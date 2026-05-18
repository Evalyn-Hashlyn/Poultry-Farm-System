function getToken() {
    return localStorage.getItem('token');
}

function checkAuth() {
    const token = getToken();

    if (!token) {
        window.location.href = '/login';
    }
}

async function authFetch(url, options = {}) {
    const token = getToken();

    const res = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token, // 🔥 CRITICAL
            ...(options.headers || {})
        }
    });

    // auto logout if invalid
    if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('token');
        window.location.href = '/login';
    }

    return res;
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
}