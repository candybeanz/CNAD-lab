const express = require('express'); 
const dotenv = require('dotenv'); 
const productRoutes = require('./routes/product');
const requestLogger = require('./middleware/logger');
// Load config 
dotenv.config(); 
 
const app = express(); 
const port = process.env.PORT || 3001; 


// Middleware to parse JSON bodies 
app.use(express.json()); 
app.use(requestLogger);  // Assign an ID and log the request
app.use('/api/products', productRoutes); // Handle product requests
// Place this AT THE END, after all routes 
app.use((err, req, res, next) => { 
    console.error(err.stack); 
    res.status(500).json({ message: 'Internal Server Error' }); 
}); 
app.listen(port, () => { 
    console.log(`${process.env.SERVICE_NAME} running on 
http://localhost:${port}`); 
}); 