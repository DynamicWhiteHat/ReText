const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/proxy', async (req, res) => {
    const { url } = req.query;
    const response = await axios.get(url);
    res.send(response.data);
});

app.listen(3000, () => console.log('Proxy running on port 3000'));