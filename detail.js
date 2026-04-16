const params = new URLSearchParams(window.location.search);
const coinId = params.get('id');

async function loadDetails() {
    if (!coinId) return;

    try {
        const res = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&community_data=false&developer_data=false`);
        const coin = await res.json();

        document.getElementById('coinName').innerText = coin.name;
        document.getElementById('coinImage').src = coin.image.large;
        document.getElementById('coinDescription').innerHTML = coin.description.en.split(". ")[0] + "."; 

        const prices = coin.market_data.current_price;
        document.getElementById('prices').innerHTML = `
            <div class="price-card"><strong>USD:</strong> $${prices.usd.toLocaleString()}</div>
            <div class="price-card"><strong>EUR:</strong> €${prices.eur.toLocaleString()}</div>
            <div class="price-card"><strong>BTC:</strong> ₿${prices.btc}</div>
            <div class="price-card"><strong>ETH:</strong> Ξ${prices.eth}</div>
        `;

        const chartRes = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=7`);
        const chartData = await chartRes.json();
        renderChart(chartData.prices);

    } catch (error) {
        console.error("Error cargando detalles:", error);
    }
}

function renderChart(priceData) {
    const ctx = document.getElementById('priceChart').getContext('2d');
    
    const labels = priceData.map(p => new Date(p[0]).toLocaleDateString());
    const prices = priceData.map(p => p[1]);

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: `Price History (${coinId.toUpperCase()})`,
                data: prices,
                borderColor: '#f39c12',
                backgroundColor: 'rgba(243, 156, 18, 0.1)',
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

loadDetails();