// frontend/app.js (FINAL VERSION - WITH THEME TOGGLE)

document.addEventListener('DOMContentLoaded', () => {
    // --- DOM ELEMENT SELECTORS ---
    const dashboardContainer = document.querySelector('.dashboard-container');
    const coinsBody = document.getElementById('coins-body');
    const topMoversList = document.getElementById('top-movers-list');
    const featuredCoinInfo = document.getElementById('featured-coin-info');
    const featuredCoinPrice = document.getElementById('featured-coin-price');
    const mainChartContainer = document.getElementById('main-chart');
    const searchInput = document.querySelector('.header-search input');
    const chartControlButtons = document.querySelectorAll('.chart-controls button');
    const loadingOverlay = document.getElementById('loading-overlay');
    const themeToggleButton = document.getElementById('theme-toggle-btn'); // <-- NEW SELECTOR

    // --- STATE VARIABLES ---
    let allCoinsData = [];
    let mainChartInstance = null;
    let currentCoinId = null;

    // --- EVENT LISTENERS ---
    searchInput.addEventListener('input', handleSearch);

    chartControlButtons.forEach(button => {
        button.addEventListener('click', () => {
            const days = button.dataset.days;
            updateChartForPeriod(days);
        });
    });

    // NEW EVENT LISTENER for the theme toggle button
    themeToggleButton.addEventListener('click', () => {
        // Toggle the .light-mode class on the body
        document.body.classList.toggle('light-mode');

        // Change the icon based on the current theme
        if (document.body.classList.contains('light-mode')) {
            themeToggleButton.classList.remove('ph-sun');
            themeToggleButton.classList.add('ph-moon');
        } else {
            themeToggleButton.classList.remove('ph-moon');
            themeToggleButton.classList.add('ph-sun');
        }
    });


    /**
     * Central function to update the chart for a specific time period.
     */
    async function updateChartForPeriod(days) {
        if (!currentCoinId) return;

        chartControlButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.days === days);
        });

        const chartData = await fetchMarketChartData(currentCoinId, days);
        const currentCoin = allCoinsData.find(c => c.id === currentCoinId);
        const isPositive = currentCoin ? currentCoin.price_change_percentage_24h >= 0 : true;

        if (chartData) {
            renderMainChart(chartData, isPositive);
        }
    }
    
    /**
     * Fetches detailed historical data for the main chart from our backend.
     */
    async function fetchMarketChartData(coinId, days) {
        try {
            // <<-- ALTERADO: URL aponta diretamente para a API do CoinGecko.
            const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`);
            if (!response.ok) {
                throw new Error(`Failed to fetch chart data: ${response.statusText}`);
            }
            const data = await response.json();
            return data.prices; // <<-- ALTERADO: Retorna a propriedade "prices" do objeto de resposta.
        } catch (error) {
            console.error('Error in fetchMarketChartData:', error);
            mainChartContainer.innerHTML = `<p style="color: var(--red);">Could not load chart data.</p>`;
            return null;
        }
    }
    
    /**
     * Renders the main historical chart.
     */
    function renderMainChart(seriesData, isPositive) {
        if (mainChartInstance) {
            mainChartInstance.destroy();
        }
        
        const options = {
            chart: {
                type: 'area',
                height: '100%',
                toolbar: {
                    show: false
                }
            },
            series: [{
                name: 'Price',
                data: seriesData
            }],
            colors: [isPositive ? '#2e8b57' : '#d9534f'],
            fill: {
                type: 'gradient',
                gradient: {
                    shadeIntensity: 1,
                    opacityFrom: 0.7,
                    opacityTo: 0.1,
                    stops: [0, 90, 100]
                }
            },
            dataLabels: {
                enabled: false
            },
            stroke: {
                curve: 'smooth',
                width: 2
            },
            grid: {
                borderColor: '#3a3c5a',
                strokeDashArray: 4
            },
            tooltip: {
                theme: 'dark',
                x: {
                    format: 'dd MMM yyyy'
                }
            },
            xaxis: {
                type: 'datetime',
                labels: {
                    style: {
                        colors: '#a4a6b3'
                    }
                }
            },
            yaxis: {
                labels: {
                    formatter: (value) => `$${value.toFixed(2)}`,
                    style: {
                        colors: '#a4a6b3'
                    }
                }
            }
        };
        mainChartInstance = new ApexCharts(mainChartContainer, options);
        mainChartInstance.render();
    }
    
    /**
     * Renders a sparkline chart inside a given element.
     */
    function renderSparkline(elementId, seriesData, isPositive) {
        const options = {
            chart: {
                type: 'line',
                height: 50,
                sparkline: {
                    enabled: true
                },
                animations: {
                    enabled: false
                }
            },
            series: [{
                name: 'Price',
                data: seriesData
            }],
            colors: [isPositive ? '#2e8b57' : '#d9534f'],
            stroke: {
                curve: 'smooth',
                width: 2
            },
            tooltip: {
                enabled: false
            },
            xaxis: {
                labels: {
                    show: false
                },
                axisBorder: {
                    show: false
                },
                axisTicks: {
                    show: false
                }
            },
            yaxis: {
                labels: {
                    show: false
                }
            },
            grid: {
                show: false
            }
        };
        const chart = new ApexCharts(document.getElementById(elementId), options);
        chart.render();
    }
    
    /**
     * Handles the search input event to filter the coin list.
     */
    function handleSearch() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredCoins = allCoinsData.filter(coin =>
            coin.name.toLowerCase().includes(searchTerm) ||
            coin.symbol.toLowerCase().includes(searchTerm)
        );
        renderCoinList(filteredCoins);
    }
    
    /**
     * Renders the "Top Movers" list in the sidebar.
     */
    function renderTopMovers() {
        const top6 = allCoinsData.slice(0, 6);
        topMoversList.innerHTML = '<h3>Top Movers</h3>';
        
        top6.forEach(coin => {
            const priceChange = coin.price_change_percentage_24h;
            const priceChangeClass = priceChange >= 0 ? 'price-up' : 'price-down';
            const coinElement = document.createElement('div');
            coinElement.className = 'mover-item';
            coinElement.innerHTML = `
                <img src="${coin.image}" width="24" height="24">
                <div>
                    <h4>${coin.name}</h4>
                    <span>${coin.current_price.toLocaleString("en-US", { style: "currency", currency: "USD" })}</span>
                </div>
                <span class="${priceChangeClass}">${priceChange ? priceChange.toFixed(2) : '0.00'}%</span>
            `;
            coinElement.addEventListener('click', () => updateFeaturedCard(coin));
            topMoversList.appendChild(coinElement);
        });
    }
    
    /**
     * Renders the main coin table.
     */
    function renderCoinList(coinsToRender = allCoinsData) {
        coinsBody.innerHTML = "";

        if (coinsToRender.length === 0) {
            coinsBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 40px;">No coins found matching your search.</td>
                </tr>
            `;
            return;
        }

        coinsToRender.forEach(coin => {
            const row = document.createElement('tr');
            const priceChange = coin.price_change_percentage_24h;
            const priceChangeClass = priceChange >= 0 ? 'price-up' : 'price-down';
            const chartId = `chart-${coin.id}`;
            row.innerHTML = `
                <td><div class="coin-cell"><img src="${coin.image}" alt="${coin.name}" width="24" height="24">${coin.name}</div></td>
                <td>$${coin.current_price.toLocaleString()}</td>
                <td class="${priceChangeClass}">${typeof priceChange === "number" ? priceChange.toFixed(2) + "%" : "N/A"}</td>
                <td>$${coin.market_cap ? coin.market_cap.toLocaleString() : "N/A"}</td>
                <td><div id="${chartId}" class="sparkline"></div></td>
            `;
            row.addEventListener('click', () => updateFeaturedCard(coin));
            coinsBody.appendChild(row);
            
            if (coin.sparkline_in_7d && coin.sparkline_in_7d.price) {
                renderSparkline(chartId, coin.sparkline_in_7d.price, priceChange >= 0);
            }
        });
    }

    /**
     * Updates the main featured card's text info and triggers the default chart load.
     */
    async function updateFeaturedCard(coin) {
        if (!coin) return;
        currentCoinId = coin.id;

        const price = coin.current_price ? coin.current_price.toLocaleString('en-US', { style: 'currency', 'currency': 'USD' }) : 'N/A';
        const priceChange = coin.price_change_percentage_24h;
        const priceChangeText = typeof priceChange === 'number' ? `${priceChange.toFixed(2)}%` : 'N/A';
        const priceChangeClass = priceChange >= 0 ? 'price-up' : 'price-down';

        featuredCoinInfo.innerHTML = `<h2>${coin.name}</h2><p>${coin.symbol.toUpperCase()}</p>`;
        featuredCoinPrice.innerHTML = `<h1>${price}</h1><span class="${priceChangeClass}">${priceChangeText}</span>`;

        await updateChartForPeriod('7');
    }

    /**
     * Main function to fetch the initial list of coins.
     */
    async function fetchCoins() {
        loadingOverlay.classList.remove('hidden');

        try {
            // <<-- ALTERADO: URL aponta diretamente para a API do CoinGecko.
            const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true');
            if (!response.ok) throw new Error('Network response was not ok');
            allCoinsData = await response.json();
            
            await updateFeaturedCard(allCoinsData[0]);
            
            renderTopMovers();
            renderCoinList();
        } catch (error) {
            console.error("Error fetching coin list:", error);
            dashboardContainer.innerHTML = `
                <div style="color: var(--red); text-align: center; padding: 50px; grid-column: 1 / -1;">
                    <h2>Oops! Something went wrong.</h2>
                    <p>We couldn't load the cryptocurrency data. Please try again later.</p>
                </div>
            `;
        } finally {
            loadingOverlay.classList.add('hidden');
        }
    }
    
    // Start the entire process
    fetchCoins();
});