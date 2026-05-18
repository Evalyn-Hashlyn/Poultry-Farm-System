checkAuth();

// ================= SOCKET =================
let socket;

function initSocket() {

    if (typeof io === 'undefined') {
        console.error('Socket.io not loaded');
        return;
    }

    socket = io();

    socket.on('connect', () => {
        console.log('Socket connected');
    });

    socket.on('farm-update', () => {
        loadDashboard();
    });
}

initSocket();

// ================= DASHBOARD =================
async function loadDashboard() {

    try {

        const birds = await (await authFetch('/api/birds')).json();
        const eggs = await (await authFetch('/api/eggs')).json();
        const feeds = await (await authFetch('/api/feeds')).json();
        const sales = await (await authFetch('/api/sales')).json();
        const mortality = await (await authFetch('/api/mortality')).json();

        const totalBirds = birds.reduce((s, b) => s + Number(b.count || 0), 0);
        const totalEggs = eggs.reduce((s, e) => s + Number(e.quantity || 0), 0);
        const totalFeeds = feeds.reduce((s, f) => s + Number(f.quantity || 0), 0);
        const totalRevenue = sales.reduce((s, x) => s + Number(x.total || 0), 0);
        const totalMortality = mortality.reduce((s, m) => s + Number(m.count || 0), 0);

        const mortalityRate =
            totalBirds > 0 ? (totalMortality / totalBirds) * 100 : 0;

        // ================= UI UPDATE =================
        document.getElementById('birdCount').innerText = totalBirds;
        document.getElementById('eggCount').innerText = totalEggs;
        document.getElementById('feedStock').innerText = totalFeeds;
        document.getElementById('revenue').innerText =
            'UGX ' + totalRevenue.toLocaleString();

        // ================= ALERTS =================
        if (totalFeeds < 20) {
            console.warn("Low feed alert!");
        }

        if (mortalityRate > 5) {
            console.warn("High mortality alert!");
        }

        // ================= CHARTS =================
        renderCharts(eggs || [], sales || []);

    } catch (err) {
        console.error('Dashboard load error:', err);
    }
}

// ================= CHARTS =================
let eggChart;
let salesChart;

function renderCharts(eggs, sales) {

    const eggCtx = document.getElementById('eggChart');
    const salesCtx = document.getElementById('salesChart');

    if (!eggCtx || !salesCtx) return;

    // destroy old charts to prevent duplication
    if (eggChart) eggChart.destroy();
    if (salesChart) salesChart.destroy();

    // ================= EGG CHART =================
    eggChart = new Chart(eggCtx, {
        type: 'line',
        data: {
            labels: eggs.map(e =>
                e.date ? new Date(e.date).toLocaleDateString() : ''
            ),
            datasets: [{
                label: 'Egg Production',
                data: eggs.map(e => Number(e.quantity || 0))
            }]
        },
        options: {
            responsive: true
        }
    });

    // ================= SALES CHART =================
    salesChart = new Chart(salesCtx, {
        type: 'bar',
        data: {
            labels: sales.map(s => s.product || ''),
            datasets: [{
                label: 'Revenue',
                data: sales.map(s => Number(s.total || 0))
            }]
        },
        options: {
            responsive: true
        }
    });
}

// ================= INIT =================
loadDashboard();