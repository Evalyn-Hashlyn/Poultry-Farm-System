document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    const message = document.getElementById('message');
    try {
        const res = await fetch('/api/auth/register', {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password, role })
        });

        const data = await res.json();

        if (!res.ok) {
            message.textContent = data.message || "Registration failed";
            message.style.color = "red";
            return;
        }

        message.textContent = "Account created successfully! Redirecting to login...";
        message.style.color = "green";

        setTimeout(() => {
            window.location.href = '/';
        }, 2000);

    } catch (err) {
        message.textContent = "An error occurred during registration.";
        message.style.color = "red";
    }
});