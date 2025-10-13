// backend/server.js (CORRECTED VERSION)

const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());

// --- ROTA 1: BUSCAR A LISTA PRINCIPAL DE MOEDAS ---
// <-- ESTA ROTA ESTAVA FALTANDO
app.get('/api/coins', async (req, res) => {
    try {
        const response = await axios.get('https://api.coingecko.com/api/v3/coins/markets', {
            params: {
                vs_currency: 'usd',
                order: 'market_cap_desc',
                per_page: 20,
                page: 1,
                sparkline: true
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error("Error fetching main coin list:", error);
        res.status(500).json({ message: 'Error fetching cryptocurrency list.' });
    }
});

// --- ROTA 2: BUSCAR OS DADOS HISTÓRICOS PARA O GRÁFICO ---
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
            }
        });
        res.json(response.data.prices);
    } catch (error) {
        console.error(`Error fetching market chart for ${id}:`, error);
        res.status(500).json({ message: `Failed to fetch market chart for coin ${id}.` });
    }
});


app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});