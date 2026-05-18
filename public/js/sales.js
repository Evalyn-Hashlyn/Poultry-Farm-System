const socket = io();

socket.on('farm-update', () => {
    loadBirds?.();
    loadEggs?.();
    loadFeeds?.();
    loadSales?.();
});

async function addSale() {

    const product =
        document.getElementById('product').value;

    const quantity =
        document.getElementById('quantity').value;

    const price =
        document.getElementById('price').value;

    console.log({
        product,
        quantity,
        price
    });

    const res = await authFetch('/api/sales', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            product,
            quantity,
            price,
            total: quantity * price
        })
    });

    const data = await res.json();

    console.log(data);


    async function loadSales() {

    try {

        const res = await authFetch('/api/sales');

        const data = await res.json();

        console.log(data);

        const table = document.getElementById('salesTable');

        if (!table) return;

        table.innerHTML = '';

        data.forEach((s) => {

            const row = `
                <tr>
                    <td>${s.product}</td>
                    <td>${s.quantity}</td>
                    <td>${s.price}</td>
                    <td>${s.total}</td>
                    <td>
                        ${new Date(s.createdAt)
                            .toLocaleDateString()}
                    </td>
                </tr>
            `;

            table.innerHTML += row;
        });

    } catch (err) {

        console.error('Load sales error:', err);
    }
}
    loadSales();
}