javascript
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

// Allow any website to use this proxy
app.use(cors({
    origin: '*'
}));

app.use(express.json());

// Test endpoint - shows proxy is working
app.get('/', (req, res) => {
    res.json({ 
        message: 'BuyerRadar Proxy is working!',
        status: 'online',
        time: new Date().toISOString()
    });
});

// Main proxy endpoint
app.post('/proxy', async (req, res) => {
    const { url } = req.body;
    
    console.log(`Proxying request to: ${url}`);
    
    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'BuyerRadar-Proxy/1.0'
            },
            timeout: 15000
        });
        
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ 
            error: 'Failed to fetch data',
            details: error.message
        });
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`✅ Proxy running on port ${PORT}`);
});
