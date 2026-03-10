const express = require("express");
const { validatesignupdata } = require("../utils/validator");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const authRoutes = express.Router();

authRoutes.post("/signup", async (req, res) => {
  try {
    const { firstName, lastName, email, password, gender } = req.body;
    validatesignupdata(req.body);

    const passwordhash = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName,
      email,
      password: passwordhash,
      gender,
    });

    const savedUser = await user.save();
    const token = await savedUser.getJWT();

    res.cookie("token", token);
    res.json({ message: "user created successfully", data: savedUser });
  } catch (err) {
    res.status(400).send("error saving the user:" + err.message);
  }
});

authRoutes.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });
    if (!user) {
      throw new Error("invaid credentials");
    }

    const ispasswordvalid = await user.validatePassword(password);

    if (ispasswordvalid) {
      const token = await user.getJWT();

      res.cookie("token", token);
      // console.log(token);

      res.send(user);
    } else {
      throw new Error("invalid password");
    }
  } catch (err) {
    res.status(400).send("login failed " + err.message);
  }
});

authRoutes.post("/logout", async (req, res) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
  });
  res.send("user logged out successfully");
});

module.exports = authRoutes;
