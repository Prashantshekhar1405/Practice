const adminAuth = (req , res , next) => {
    console.log("adimin is being authorized");
    const token = "xyz";
    const isAdimnAutherized = token === "xyz";
    if(!isAdimnAutherized) {
        res.status(401).send("unauthorized user");
    } else {

        next();
    }
}

module.exports = {
    adminAuth
}

