require('dotenv').config();

const express = require('express');

const app = express();

const connectDB = require('./db/db');

const cors = require('cors');
const cookieParser = require('cookie-parser');
const userRoutes = require('./routes/user.routes');

app.use(cors());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());



connectDB();

app.get('/', (req, res) => {
    res.send('Hi, I am home page');
})

app.use('/user', userRoutes);

module.exports = app;

