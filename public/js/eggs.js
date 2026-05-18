checkAuth(); // 🔐 ensure user is logged in

const socket = io();

socket.on('farm-update', () => {
    loadBirds?.();
    loadEggs?.();
    loadFeeds?.();
    loadSales?.();
});

async function loadEggs() {
    try {
        const res = await authFetch('/api/eggs');

        if (!res.ok) {
            console.error('Failed to load eggs:', res.status);
            return;
        }

        const data = await res.json();

        const table = document.getElementById('eggTable');
        table.innerHTML = '';

        data.forEach(e => {
            table.innerHTML += `
                <tr>
                    <td>${e.quantity}</td>
                    <td>${new Date(e.createdAt).toLocaleDateString()}</td>
                </tr>
            `;
        });

    } catch (err) {
        console.error('Error loading eggs:', err);
    }
}

async function addEgg() {
    try {
        const quantity = document.getElementById('quantity').value;
        const date = document.getElementById('date').value;

        if (!quantity || !date) {
            alert('Please fill all fields');
            return;
        }

        const res = await authFetch('/api/eggs', {
            method: 'POST',
            body: JSON.stringify({
                quantity,
                date: new Date(date)
            })
        });

        const data = await res.json();

        if (!res.ok) {
            console.error('Egg error:', data);
            alert(data.message || 'Failed to add eggs');
            return;
        }

        loadEggs();

    } catch (err) {
        console.error('Add egg error:', err);
    }
}

loadEggs();