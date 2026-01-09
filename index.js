const express = require('express');
const app = express();

require('dotenv').config();

app.use(express.json());

const userRoute = require('./routes/userRoute');
app.use('/user',userRoute);

const dbconnect = require('./config/db');
dbconnect();

app.listen(process.env.PORT,()=>{
    console.log("app listen in "+process.env.PORT);
})