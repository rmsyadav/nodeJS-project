const express = require('express');
const dotenv = require('dotenv');


dotenv.config({path:'./config.env'});

const server = express();

server.use(express.json()); 

server.use(express.urlencoded({extended: true})); 

server.get('/api/auth', (req, res)=>{
    res.send("Welcome to Auth Service API");
});

server.use('/api/auth', require('./controller/authServiceController'));

const PORT = process.env.PORT || 7000;  
server.listen(PORT, (err)=>{
     if (err) console.log(err);
    console.log("Auth Service Server listening on PORT", PORT);
});

