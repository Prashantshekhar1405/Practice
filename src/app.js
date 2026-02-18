const express = require("express");

const app = express();


app.use("/admin" , (req , res , next) => {
    console.log("adimin is being authorized");
    const token = "xy";
    const isAdimnAutherized = token === "xyz";
    if(!isAdimnAutherized) {
        res.status(401).send("unauthorized user");
    } else {

        next();
    }
})
app.get("/admin/getalldata" , (req , res) => {
    res.send("got all the data of the users ");
})
app.delete("/admin/deleteUser" , (req , res) => {
    res.send("deleted all users");
})

app.listen(7777 , () => {
    console.log("server is successfully listening on port 7777...");
})