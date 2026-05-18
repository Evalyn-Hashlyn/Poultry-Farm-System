checkAuth();

const socket = io();

socket.on('farm-update', () => {
    loadBirds?.();
    loadEggs?.();
    loadFeeds?.();
    loadSales?.();
});

async function loadFeeds() {
    const res = await authFetch('/api/feeds');
    const data = await res.json();

    const table = document.getElementById('feedTable');
    table.innerHTML = '';

    data.forEach((f) => {
        const row = `
            <tr>
                <td>${f.type}</td>
                <td>${f.quantity}</td>
                <td>${f.threshold}</td>
                <td>${new Date(f.createdAt).toLocaleDateString()}</td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

async function addFeed() {
    const type = document.getElementById('type').value;
    const quantity = document.getElementById('quantity').value;
    const threshold = document.getElementById('threshold').value;
    const date = document.getElementById('date').value;

    await authFetch('/api/feeds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, quantity, threshold, 
            date : new Date(date)  })
    });

    loadFeeds();
}

loadFeeds();