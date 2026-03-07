const express = require("express");
const { userAuth } = require("../middleware/auth");
const { validateEditProfiledata } = require("../utils/validator")
const validator = require("validator");
const bcrypt = require("bcrypt");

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
});

profileroute.patch("/profile/setpassword" , userAuth , async (req , res) => {
  try  {
    const { newPassword } = req.body;

  if(!newPassword) {
    return res.status(400).send("new Password is required");
  }
  if(!validator.isStrongPassword(newPassword)) {
    return res.status(400).send("use Strong password");
  }

  const user = req.user;

  const hashedPassword = await bcrypt.hash(newPassword , 10);
  user.password = hashedPassword;

  await user.save();

  res.clearCookie("token"); 

  res.send("Password updated successfully. Please login again.");
  }
  catch(err) {
    res.status(400).send("something went wrong");
  }
  
});


module.exports = profileroute;