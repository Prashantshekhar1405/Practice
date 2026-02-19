const  mongoose  = require("mongoose");

const connectDB = async() => {
    await mongoose.connect("mongodb+srv://prashantshekhar2541_db_user:vY7P5zwcKz6R1otJ@datapractice.kzle4vj.mongodb.net/test");
};

module.exports = connectDB;