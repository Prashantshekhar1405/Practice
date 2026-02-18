const express = require("express");

const app = express();

const { adminAuth } = require("./middleware/auth");

app.use("/admin" , adminAuth);

app.get("/admin/getalldata" , (req , res) => {
    res.send("got all the data of the users ");
})
app.delete("/admin/deleteUser" , (req , res) => {
    res.send("deleted all users");
})

app.listen(7777 , () => {
    console.log("server is successfully listening on port 7777...");
})