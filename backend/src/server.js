require('dotenv').config();
const express = require('express')
const userRoutes = require('./routes/userRoutes.js')
const {randomUUId} = require('crypto')

const logger = require('pino')({
    level : process.env.LOG_LEVEL || 'debug'
});

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    logger.debug({
        method : req.method,
        path : req.path,
        body : req.body,
        query : req.query
    });
    next();
});

app.get('/health', (req, res) => {
    res.status(200).json({
        message : "Its a healthy endpoint"
    });
});

app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`App is listening on http://localhost:${PORT}`);
});

