require('dotenv').config();
const express = require('express')
const userRoutes = require('./routes/userRoutes.js')

const app = express();

app.use(express.json());
app.get('/health', (req, res) => {
    res.status(200).json({
        messsage : "Its a healthy endpoint"
    });
});

app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`App is listening on http://localhost:${PORT}`);
});

