const express = require("express");
const { userAuth } = require("../middleware/auth");
const ConnectionRequest = require("../models/connections");
const User = require("../models/user");

const userRouter = express.Router();

//api for fetching received connection requests
userRouter.get("/user/requests/received", userAuth, async (req, res) => {
  try {
    const loggedUser = req.user;

    const connectionRequest = await ConnectionRequest.find({
      toUserId: loggedUser._id,
      status: "interested",
    }).populate("fromUserId", "firstName lastName age gender about photourl");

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
      .populate("fromUserId", "firstName lastName age gender about photourl")
      .populate("toUserId", "firstName lastName age gender about photourl");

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

userRouter.get("/user/feed", userAuth, async (req, res) => {
  try {
    const loggedUser = req.user;

    const page = parseInt(req.query.page) || 1;

    let limit = parseInt(req.query.limit) || 10;
    limit = limit > 50 ? 50 : limit;

    const skip = (page - 1) * limit;

    const connectionRequest = await ConnectionRequest.find({
      $or: [{ fromUserId: loggedUser._id }, { toUserId: loggedUser._id }],
    }).select("fromUserId toUserId");

    const hideUserformfeed = new Set();

    connectionRequest.forEach((req) => {
      hideUserformfeed.add(req.fromUserId.toString());
      hideUserformfeed.add(req.toUserId.toString());
    });

    const user = await User.find({
      $and: [
        { _id: { $nin: Array.from(hideUserformfeed) } },
        { _id: { $ne: loggedUser._id } },
      ],
    })
      .select("firstName lastName photourl gender about")
      .skip(skip)
      .limit(limit);

    res.json({ data: user });
  } catch (err) {
    res.status(400).json({
      message: "something went wrong " + err.message,
    });
  }
});
module.exports = userRouter;
