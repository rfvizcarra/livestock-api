const express = require('express');
const axios = require('axios'); // Import Axios
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));
app.use(express.json());

// IMPORTANT: Replace this with the local IP address of Laptop A (the one with Python/SQL)
const AGENT_API_URL = 'https://cartographical-verrucose-elinor.ngrok-free.dev/get-inventory';

// This endpoint now forwards the search request to the Python agent
app.post('/api/search', async (req, res) => {
    const { sku } = req.body;
    console.log(`Forwarding search for SKU: ${sku} to the on-premise agent...`);

    try {
        // Use Axios to send a POST request to the Python/Flask server
        const response = await axios.post(AGENT_API_URL, { sku: sku });

        // Send the agent's response back to the browser
        res.status(200).json(response.data);

    } catch (error) {
        console.error("Error contacting the agent:", error.message);
        // Pass along the agent's error message if it exists
        if (error.response) {
             res.status(error.response.status).json(error.response.data);
        } else {
             res.status(500).json({ error: "Could not connect to the on-premise agent." });
        }
    }
});

// By adding '0.0.0.0', we tell the server to accept connections from any device on the network.
app.listen(PORT, () => {
    console.log(`✅ Server is running and listening on port ${PORT}`);
});