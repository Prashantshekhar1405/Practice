const express = require("express");
const connectDB = require("./config/database");
const User = require("./models/user");
const app = express();
const { validatesignupdata } = require("./utils/validator");
const bcrypt = require("bcrypt");
const cookieparser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { userAuth } = require("./middleware/auth");

app.use(express.json());
app.use(cookieparser());

app.post("/signup", async (req, res) => {
  // console.log(req.body);
  
  try {
    const {firstName , lastName , email , password} = req.body;
    validatesignupdata(req.body);

    const passwordhash = await bcrypt.hash(password , 10);

    const user = new User({
      firstName ,
      lastName , 
      email , 
      password : passwordhash
    });

    await user.save();
    res.send("user added successfully");
  } catch (err) {
    res.status(400).send("error saving the user:" + err.message);
  }
});

app.post("/login" , async (req , res) =>{
  try {
    const {email , password} = req.body;

    const user = await User.findOne({email : email});
    if(!user) {
      throw new Error("invaid credentials");
    }
    
    const ispasswordvalid = await bcrypt.compare(password , user.password);

    if(ispasswordvalid) {
      const token = await jwt.sign({_id : user._id} , "Secret@key1234");
      res.cookie("token" , token);
      // console.log(token);

      res.send("user loged in successfully");
    } else {
      throw new Error("invalid password");
    }
  }
  catch(err) {
    res.status(400).send("login failed " + err.message);
  }
})


app.get("/profile" ,userAuth ,  async (req , res) => {
  try {
    const user = req.user;
    res.send(user);
  }
  catch(err) {
    res.status(400).send("ERROR" + err.message);
  }
})


// get all users
app.get("/alluser", async (req, res) => {
  try {
    const user = await User.find({});
    console.log(user);
    res.send("user got successfully");
  } catch (err) {
    res.status(404).send("user not found" + err.message);
  }
});
// get single user by email
app.get("/user", async (req, res) => {
  const emailId = req.body.email;
  try {
    const user = await User.find({ email: emailId });
    console.log(user);
    res.send("user found");
  } catch (err) {
    res.status(400).send("something went wrong " + err.message);
  }
});
// get single usesr by id
app.get("/userbyid", async (req, res) => {
  const id = req.body._id;
  try {
    const user = await User.findById(id);
    console.log(user);
    res.send("user found");
  } catch (err) {
    res.status(404).send("user not found " + err.message);
  }
});
// delete user by id
app.delete("/user", async (req, res) => {
  const userId = req.body._id;
  try {
    await User.findByIdAndDelete({ _id: userId });
    res.send("user deleted successfully");
  } catch (err) {
    res.status(400).send("something went wrong " + err.message);
  }
});

// update user by id

app.patch("/user/:userId", async (req, res) => {
  const userId = req.params?.userId;
  const data = req.body;
  try {
    const ALLOWED_UPDATES = ["skills", "age", "password", "gender"];

    const isupdateallowed = Object.keys(data).every((k) => {
      ALLOWED_UPDATES.includes(k);
    });
    if (!isupdateallowed) {
      throw new Error("update not allowed");
    }

    await User.findByIdAndUpdate(userId, data, {
      runValidators: true, // by adding this , the validator function will also run when the user data is being updated
      returnDocument: "after",
    });

    res.send("user updated successfully");
  } catch (err) {
    res.status(400).send("something went wrong " + err.message);
  }
});

connectDB()
  .then(() => {
    console.log("database connected successfully");
    app.listen(7777, () => {
      console.log("server is successfully listening on port 7777...");
    });
  })
  .catch((err) => {
    console.error("database cannot be connected");
  });
