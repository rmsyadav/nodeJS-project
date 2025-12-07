const { Router } = require('express');
const { generateToken, verifyToken } = require('../service/authServiceControllerHandler');

const app = Router();


app.post('/token', generateToken)

app.post('/verify', verifyToken)

module.exports = app;