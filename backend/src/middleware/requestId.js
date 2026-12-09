const crypto = require('crypto');

const requestIdMiddleware = (req, res, next) =>{
    const requestId = crypto.randomUUID();

    // Attach ID to request object
    req.requestId = requestId;

    // sending reqId to the headers
    res.setHeader('X-Request-Id', requestId);

    next();
}

module.exports = requestIdMiddleware;