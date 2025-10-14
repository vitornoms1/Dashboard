const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3001;

const cache = {
    coinList: {
        timestamp: 0,
        data: null
    }
};
const CACHE_DURATION = 2 * 60 * 1000; 

app.use(cors());

app.get('/api/coins', async (req, res) => {
    const now = Date.now();

    if (cache.coinList.data && (now - cache.coinList.timestamp < CACHE_DURATION)) {
        console.log('Serving coin list from cache.');
        return res.json(cache.coinList.data);
    }

    console.log('Fetching fresh coin list from CoinGecko.');
    try {
        const response = await axios.get('https://api.coingecko.com/api/v3/coins/markets', {
            params: {
                vs_currency: 'usd',
                order: 'market_cap_desc',
                per_page: 20,
                page: 1,
                sparkline: true
            },
            timeout: 10000
        });

        cache.coinList.data = response.data;
        cache.coinList.timestamp = now;

        res.json(response.data);
    } catch (error) {
        console.error("Error fetching main coin list:", error.message);
        res.status(500).json({ message: 'Error fetching cryptocurrency list.' });
    }
});

app.get('/api/coins/:id/market_chart', async (req, res) => {
    const { id } = req.params;
    const { days } = req.query;

    if (!days) {
        return res.status(400).json({ message: 'The "days" query parameter is required.' });
    }

    try {
        const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}/market_chart`, {
            params: {
                vs_currency: 'usd',
                days: days,
            },
            timeout: 10000 
        });
        res.json(response.data.prices);
    } catch (error) {
        console.error(`Error fetching market chart for ${id} with days=${days}:`, error.message);
        res.status(500).json({ message: `Failed to fetch market chart for coin ${id}.` });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});