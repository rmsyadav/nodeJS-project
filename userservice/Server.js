const express = require('express');
const dotenv = require('dotenv');
const getDBConnection = require('./database-connection/getDBConnection');

dotenv.config({path:'./config.env'});

getDBConnection();

const server = express();

server.use(express.json());

server.use(express.urlencoded({extended: true})); 

server.get('/api/users', (req, res)=>{
    res.send("Welcome to User Service API");
});

server.use('/api/users', require('./controller/userController'));

const PORT = process.env.PORT || 6000;  
server.listen(PORT, (err)=>{
     if (err) console.log(err);
    console.log("User Service Server listening on PORT", PORT);
});
