const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());


app.get('/', (req, res) => {
    res.json({ message: "Welcome to the smallest backend ever!...made by Bakhtawar Azhar a junior full-stack web developer" });
});


app.get('/status', (req, res) => {
    res.json({ status: "Online", uptime: process.uptime() });
});


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});