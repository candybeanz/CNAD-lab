const crypto = require('crypto'); // Built into Node.js; no npm install needed

const requestLogger = (req, res, next) => {
    const requestId = crypto.randomUUID(); // Generate a unique request ID

    req.requestId = requestId; // Let later route functions access the ID

    console.log(
        `[${new Date().toISOString()}] [ID:${requestId}] ${req.method} ${req.url}`
    ); // Record the request in the server terminal

    res.setHeader('X-Request-Id', requestId); // Include its ID in the response headers

    next(); // Continue to the matching route
};

module.exports = requestLogger; // Make this function available to app.js