const express = require('express'); 
const router= express.Router();

const checkApiKey = (req, res, next) => {
    const apiKey = req.headers['x-api-key']; // Read the client's key

    if (apiKey !== process.env.API_SECRET) { // Compare with your .env secret
        return res.status(403).json({
            message: 'Forbidden: Invalid API Key'
        });
    }

    next(); // Correct key: continue to the POST handler
};

let products = [ 
    { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics' }, 
    { id: 2, name: 'Coffee Maker', price: 49.99, category: 'Home' } 
]; 
 
// GET all products 
router.get('/', (req, res) => { 
    res.json(products); 
}); 
 
// GET a single product by ID 
router.get('/:id', (req, res) => { 
    const productId = parseInt(req.params.id); 
    const product = products.find(p => p.id === productId); 
 
    if (!product) { 
        return res.status(404).json({ message: 'Product not found' }); 
    } 
    res.json(product); 
}); 

// POST create a new product 
router.post('/', checkApiKey, (req, res) => { 
    const { name, price, category } = req.body; 
 
    // Input Validation 
    if (!name || !price) { 
        return res.status(400).json({ 
            error: 'Bad Request', 
            message: 'Name and Price are required fields.' 
        }); 
    } 
    if (typeof price !== 'number' || price <= 0) { 
         return res.status(400).json({ 
            error: 'Bad Request', 
            message: 'Price must be a positive number.' 
        }); 
    } 
    const newProduct = { 
        id: products.length + 1, 
        name, 
        price, 
        category: category || 'Uncategorized' 
    }; 
    products.push(newProduct); 
    res.status(201).json(newProduct); 
});

router.put('/:id', (req, res) => { // Handle PUT for a particular product
    const productId = parseInt(req.params.id); // Read ID from URL as a number
    const product = products.find(p => p.id === productId); // Find that product

    if (!product) { // No matching product
        return res.status(404).json({
            message: 'Product not found'
        }); // Send Not Found and stop
    }

    const { name, price, category } = req.body; // Read the replacement details

    if (!name || price === undefined || !category) { // Require all 3 fields
        return res.status(400).json({
            message: 'Validation failed: name, price, and category are required.'
        }); // Reject incomplete data
    }

    if (typeof price !== 'number' || price < 0) { // Reject non-numbers or negatives
        return res.status(400).json({
            message: 'Price must be a positive number.'
        });
    }

    product.name = name;         // Update the stored product's name
    product.price = price;       // Update its price
    product.category = category; // Update its category

    res.json(product); // Return the updated product; default status 200
});

router.delete('/:id', (req, res) => { // Handle DELETE for the ID in the URL
    const productId = parseInt(req.params.id); // Convert URL ID to a number

    const index = products.findIndex(p => p.id === productId);
    // Find the matching product's POSITION in the array, not its ID

    if (index === -1) { // -1 means no matching product was found
        return res.status(404).json({
            message: 'Product not found'
        }); // Send Not Found and stop
    }

    products.splice(index, 1); // Starting at that position, remove 1 item
    res.status(204).send();    // Send success with no response body
});

module.exports = router;
