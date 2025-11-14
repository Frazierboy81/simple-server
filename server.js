const express = require('express');
const path = require('path')

const app = express();

const PORT = 4000;

// Middleware

app.use(express.static(path.join(__dirname, 'public')));

// =====Routes=====

app.get('/', (request, response) => {
    console.log(request.url);
    console.log('\nHeaders: ' + request.headers)

    response.send('<h1>Hello from Express!</h1>')
});


app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`);
    
});