// Simple Node.js server for testing clean URLs locally
// Run with: node server.js

const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files
app.use(express.static('.'));

// Handle clean URLs - redirect to .html files
app.get('/:page', (req, res, next) => {
    const page = req.params.page;
    
    // Skip if it's a file with extension or assets
    if (page.includes('.') || page === 'assets' || page === 'css' || page === 'js') {
        return next();
    }
    
    const filePath = path.join(__dirname, `${page}.html`);
    
    // Check if the HTML file exists
    require('fs').access(filePath, require('fs').constants.F_OK, (err) => {
        if (err) {
            return next(); // File doesn't exist, continue to next middleware
        }
        res.sendFile(filePath);
    });
});

// Handle root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Clean URLs are working! Try:');
    console.log('- http://localhost:3000/');
    console.log('- http://localhost:3000/domestic');
    console.log('- http://localhost:3000/international');
});