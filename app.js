const express = require('express');
const { tokenToString } = require('typescript');

const app = express();

app.get('/hello', (req, res) => {
    res.status(200).send('Hello, World!');
});

app.post('/login', express.json(), (req, res) => {

    const { email, password } = req.body;

    if (email === 'user@gmail.com' && password === 'password123') {
        res.json({ token: "access_token" });
    } else {
        res.status(401).send('Invalid credentials');
    }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});