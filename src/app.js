const express = require("express");
const connectDB = require("./config/database");
const cookieparser = require("cookie-parser");
const cors = require("cors");

require("dotenv").config();

const app = express();

const authRoutes = require("./routes/auth");
const profileroute = require("./routes/profile");
const requestroute = require("./routes/request");
const userRouter = require("./routes/user");

app.use(cors({
  origin : "http://localhost:5173",
  credentials : true ,
}));
app.use(express.json());
app.use(cookieparser());

app.use("/" , authRoutes);
app.use("/" , profileroute);
app.use("/" , requestroute);
app.use("/" , userRouter);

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
