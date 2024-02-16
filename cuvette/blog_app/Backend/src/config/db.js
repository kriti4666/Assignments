const mongoose = require("mongoose");


const Connect =  () => {
    try {
        mongoose.connect(process.env.URL, { useNewUrlParser: true });
        console.log("Database connected successfully");
        
    } catch (err) {
        console.log("Error while connecting with the Database", err)
    }

    return mongoose.connect(process.env.URL)
}

module.exports = Connect;

