const mongoose = require('mongoose');

require('dotenv').config();


const connectDb = ()=>{
    mongoose.connect(process.env.DATABSE_URL)
    .then(()=>{
        console.log("Connection established");
    })
    .catch((error)=>{
        console.log("connection not established");
        console.log(error);
        process.exit(1);
    })
}

module.exports = connectDb;