const express = require('express');
const app = express();

console.log("Server file is executing...");

app.use(express.static('public'));

app.listen(3002, () => console.log('Server running at http://localhost:3002/'));
