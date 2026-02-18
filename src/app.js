const express = require("express");

const app = express();

// request handler

// app.get("/user/:userid/:age" , (req , res) => {
//     console.log(req.params);
//     res.send({ name: "prashant shekhar" , age: "21"});
// })

// app.use("/home" , (req , res)=>{
//     res.send("this is home page");
// })
app.get("/user" , (req , res) => {
    console.log(req.query);
    res.send({ name: "prashant shekhar" , age: "21"});
})

app.post("/user/" , (req , res)=> {
    res.send("the user has been successfully registered");
})

app.delete("/user" , (req , res) => {
    res.send("the user has beeb successfully deleted");
})

app.listen(7777 , () => {
    console.log("server is successfully listening on port 7777...");
})