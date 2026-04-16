async function fetchTopCoins() {
    const container = document.getElementById('topCoins');
    try {
        const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1');
        const coins = await response.json();

        container.innerHTML = ''; 
        coins.forEach(coin => {
            container.innerHTML += `
                <div class="coin-card" onclick="window.location.href='detail.html?id=${coin.id}'" style="cursor:pointer">
                    <img src="${coin.image}" width="30" alt="${coin.name}">
                    <div>
                        <strong>${coin.name} (${coin.symbol.toUpperCase()})</strong>
                        <p>$${coin.current_price.toLocaleString()}</p>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error("Error cargando top coins:", error);
    }
}

document.getElementById('coinSearch').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        const newQuery = document.getElementById('coinSearch').value.trim();
        if (newQuery) window.location.href = `search.html?query=${newQuery}`;
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            const query = document.getElementById('coinSearch').value.trim();
            console.log("Searching: ", query); 
            
            if (!query) {
                alert("Please enter a cryptocurrency name");
                return;
            }
            window.location.href = `search.html?query=${encodeURIComponent(query)}`;
        });
    }

    fetchTopCoins();
});