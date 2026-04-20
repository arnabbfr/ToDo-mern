const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const todoRoutes = require('./routes/todo');
require('dotenv').config();

const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use('/api/todos', todoRoutes);

//test route
app.get('/', (req, res) => {
    res.send("Backend is running!!");
})

//connect to db
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to MongoDB!");
    app.listen(5000, () => {
        console.log("server is running on port 5000");
    });
})
.catch((err) => {
    console.log("Error connecting to MongoDB", err);
});