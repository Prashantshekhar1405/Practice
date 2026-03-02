const express = require("express");
const { userAuth } = require("../middleware/auth");
const ConnectionRequest = require("../models/connections");

const userRouter = express.Router();

//api for fetching received connection requests
userRouter.get("/user/requests/received", userAuth, async (req, res) => {
  try {
    const loggedUser = req.user;

    const connectionRequest = await ConnectionRequest.find({
      toUserId: loggedUser._id,
      status: "interested",
    }).populate("fromUserId", "firstName lastName age gender about");

    res.json({
      message: "Data fetched successully",
      data: connectionRequest,
    });
  } catch (err) {
    req.statusCode(400).send("ERROR " + err.message);
  }
});

// this will tell all the connections i have
userRouter.get("/user/connections", userAuth, async (req, res) => {
  try {
    const loggedUser = req.user;

    const connectionRequest = await ConnectionRequest.find({
      $or: [
        { toUserId: loggedUser._id, status: "accepted" },
        { fromUserId: loggedUser._id, status: "accepted" },
      ],
    })
      .populate("fromUserId", "firstName lastName age gender about")
      .populate("toUserId", "firstName lastName age gender about");

    const data = connectionRequest.map((row) => {
      if (row.fromUserId._id.toString() === loggedUser._id.toString()) {
        return row.toUserId;
      }
      return row.fromUserId;
    });
    res.json({
      data,
    });
  } catch (err) {
    res.status(400).json({
      message: "connections can't be fetched" + err.message,
    });
  }
});
module.exports = userRouter;
