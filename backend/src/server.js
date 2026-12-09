require('dotenv').config();
const express = require('express')
const userRoutes = require('./routes/userRoutes.js')
const requestIdMiddleware = require('./middleware/requestId.js')

const logger = require('pino')({
    level : process.env.LOG_LEVEL || 'debug'
});

const app = express();

app.use(express.json());
app.use(requestIdMiddleware);

app.use((req, res, next) => {
    res.on('finish', () => {
        const logData = {
            requestId : req.requestId,
            method : req.method,
            path : req.originalUrl,
            statuscode : req.statusCode,
            responseTime : Date.now() - req.startTime
        };

        if (res.statusCode >= 500) {
            logger.error(logData, 'Server error response');
        } 
        else if (res.statusCode >= 400) {
            logger.warn(logData, 'Client error response');
        } 
        else {
            logger.info(logData, 'Request completed successfully');
        }
    });
    req.startTime = Date.now();
    next();
});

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

app.use(requestIdMiddleware)
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, ()=>{
    console.log(`App is listening on http://localhost:${PORT}`);
});

