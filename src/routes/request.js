const express = require("express");
const requestroute = express.Router();
const { userAuth } = require("../middleware/auth");
const ConnectionRequest = require("../models/connections");
const User = require("../models/user");



requestroute.post("/request/send/:status/:toUserid" , userAuth , async (req , res) => {
   try {
    const fromUserId = req.user._id;
    const toUserId = req.params.toUserid;
    const status = req.params.status;
    const allowedStatus = ["ignored" , "interested"];

    if(!allowedStatus.includes(status)) {
        return res.status(400).json({
            message : "requested status is not allowed" ,
            status,
        })
    }

    const existingConnectionRequest = await ConnectionRequest.findOne({
        $or : [
            {fromUserId , toUserId} , 
            {fromUserId : toUserId , toUserId : fromUserId},
        ],
    });

    if(existingConnectionRequest) {
        return res.status(400).json({
            message : "connection already sent",
        })
    }

    const toUser = await User.findById(toUserId);
    if(!toUser) {
        return res.status(400).send("user does not exist");
    }

    if(fromUserId == toUserId) {
        return res.status(400).send("can't request to yourself");
    }
    const connectionRequest = new ConnectionRequest({
        fromUserId , 
        toUserId , 
        status,
    });

    const data = await connectionRequest.save();
    res.json({
        message : "connection req sent",
        data,
    });
   }
   catch(err) {
    throw new Error("Error" + err.message);
   }
});

requestroute.post("/request/review/:status/:requestId" , userAuth , async (req , res) => {
    try {
        const loggedUser = req.user;
        const { status , requestId } = req.params;
        
        const allowedStatus = ["accepted" , "rejected"];
        if(!allowedStatus.includes(status)) {
            return res.status(400).send("requested status not allowed");
        }

        const connectionRequest = await ConnectionRequest.findOne({
            _id : requestId , 
            toUserId : loggedUser._id,
            status : "interested",
        });

        if(!connectionRequest) {
            return res.status(400).json({
                message : "connection request not found",
            });
        }
        connectionRequest.status = status;
        const data = await connectionRequest.save();

        res.json({
            message : `connection ${status} succssfully`,
            data,
        });
    }
    catch(err) {
        res.status(400).send("connection request not accepted" + err.message);
    }
});
module.exports = requestroute;