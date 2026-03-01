const express = require("express");
const { userAuth } = require("../middleware/auth");
const { validateEditProfiledata } = require("../utils/validator")


const profileroute = express.Router();

profileroute.get("/profile/visit" ,userAuth ,  async (req , res) => {
  try {
    const user = req.user;
    res.send(user);
  }
  catch(err) {
    res.status(400).send("ERROR" + err.message);
  }
});

profileroute.patch("/profile/edit" , userAuth , async (req , res) => {
  try {
    if(!validateEditProfiledata(req)) {
      throw new Error("update not allowed");
    }
    const loggeduser = req.user;
    Object.keys(req.body).forEach((key) => {
      (loggeduser[key] = req.body[key]);
    });
    await loggeduser.save();

    res.json({
      message : `${loggeduser.firstName} . your profile has been updated`,
      data : loggeduser,
    })
  }
  catch(err) {
    throw new Error("request failed " + err.message);
  }
})

module.exports = profileroute;