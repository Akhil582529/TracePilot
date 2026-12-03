require('dotenv').config;
const express = require('express')
const app = express();

app.get('/health', (req, res) => {
    res.json("Its a healthy endpoint");
})

const PORT = 5000 || process.env.PORT;
app.listen(PORT, ()=>{
    console.log(`App is listening on http://localhost:${PORT}`)
});

