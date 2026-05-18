checkAuth();
const socket = io();

socket.on('farm-update', () => {
    loadMortality?.();
});

async function loadMortality() {
    const res = await authFetch('/api/mortality');
    const data = await res.json();

    const table = document.getElementById('mortalityTable');
    table.innerHTML = '';

    data.forEach(m => {
        const row = `
            <tr>
                <td>${m.count}</td>
                <td>${m.cause}</td>
                <td>
                ${m.createdAt && !isNaN(new Date(m.createdAt))
                    ? new Date(m.createdAt).toLocaleDateString()
                    : 'N/A'}
                </td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

async function addMortality() {
    const count = document.getElementById('count').value;
    const cause = document.getElementById('cause').value;
    const date = document.getElementById('date').value;

    await authFetch('/api/mortality', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count, cause, 
            date: new Date(date) })
    });

    loadMortality();
}

loadMortality();