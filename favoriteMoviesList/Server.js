const express = require('express');
const dotenv = require('dotenv');
const moviesRouter = require('./controller/MoviesController');
const getDBConnection = require('./databse-connection/getDBConnection');

dotenv.config({path:'./config.env'});
const DB_URL = process.env.DATABASE;

const server = express();

// 🔐 MongoDB Connection
getDBConnection(DB_URL);

server.use(express.json());

server.use(express.urlencoded({extended: true}));

server.get('/api/movies', (req, res)=>{
    res.send("Welcome to Favorite Movies List API");
})
server.use('/api/movies', moviesRouter);

const PORT = process.env.PORT;
server.listen(PORT, (err)=>{
     if (err) console.log(err);
    console.log("Server listening on PORT", PORT);
})
