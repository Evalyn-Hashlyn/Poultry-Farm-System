document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('errorMsg');

    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();

        if (!res.ok) {
            errorMsg.textContent = data.message || "Login failed";
            return;
        }

        // Save token
        localStorage.setItem('token', data.token);

        // Redirect
        window.location.href = '/dashboard';

    } catch (err) {
        errorMsg.textContent = "Server error. Try again.";
    }
});