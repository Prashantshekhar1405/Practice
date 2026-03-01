const express = require("express");
const requestroute = express.Router();
const { userAuth } = require("../middleware/auth");



requestroute.post("/sendConnectionRequest" , userAuth , async (req , res) => {
    const user = req.user;

    res.send(user.firstName + " sent the connection request");
});
module.exports = requestroute;