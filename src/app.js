const express = require("express");

const app = express();


app.get("/user" , 
    [(req , res , next) => {
        // res.send("fist response")
        next();
    },
    (req , res , next) =>{
        // res.send("2nd response");
        next();
    },
    (req , res , next) => {
        console.log("3rd response is being printed")
        res.send("3rd response");
        // next();
    }]
)

app.post("/user/" , (req , res)=> {
    res.send("the user has been successfully registered");
})

app.delete("/user" , (req , res) => {
    res.send("the user has beeb successfully deleted");
})

app.listen(7777 , () => {
    console.log("server is successfully listening on port 7777...");
})