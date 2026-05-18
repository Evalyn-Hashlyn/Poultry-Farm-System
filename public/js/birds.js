checkAuth(); // 🔐 ensure user is logged in

const socket = io();

socket.on('farm-update', () => {
    loadBirds?.();
    loadEggs?.();
    loadFeeds?.();
    loadSales?.();
});

async function loadBirds() {
    try {
        const res = await authFetch('/api/birds');

        if (!res.ok) {
            console.error('Load failed:', res.status);
            return;
        }

        const data = await res.json();

        const table = document.getElementById('birdTable');
        table.innerHTML = '';

        data.forEach(b => {
            table.innerHTML += `
                <tr>
                    <td>${b.breed}</td>
                    <td>${b.age}</td>
                    <td>${b.healthStatus}</td>
                    <td>${b.count}</td>
                </tr>
            `;
        });

    } catch (err) {
        console.error('Error loading birds:', err);
    }
}

async function addBird() {
    try {
        const breed = document.getElementById('breed').value;
        const age = document.getElementById('age').value;
        const healthStatus = document.getElementById('healthStatus').value;
        const count = document.getElementById('count').value;

        if (!breed || !age || !healthStatus || !count) {
            alert('Please fill all fields');
            return;
        }

        const res = await authFetch('/api/birds', {
            method: 'POST',
            body: JSON.stringify({ breed, age, healthStatus, count })
        });

        if (!res.ok) {
            const err = await res.json();
            console.error('Add failed:', err);
            alert(err.message || 'Failed to add bird');
            return;
        }

        // Clear inputs
        document.getElementById('breed').value = '';
        document.getElementById('age').value = '';
        document.getElementById('healthStatus').value = '';
        document.getElementById('count').value = '';

        loadBirds();

    } catch (err) {
        console.error('Error adding bird:', err);
    }
}

loadBirds();