const validator = require("validator");


const validatesignupdata = (req) => {
    const { firstName, lastName, email, password } = req;
    if(!firstName || !lastName) {
        throw new Error("Invalid name");
    }
    else if(!validator.isEmail(email)) {
        throw new Error("invalid email address");
    }
    else if(!validator.isStrongPassword(password)) {
        throw new Error("use strong password");
    }
}

const validateEditProfiledata = (req) => {
    const isallowed = ["firstName" , "lastName" , "about" , "gender" , "photourl"];

    const isvalidoperation = Object.keys(req.body).every((key) => 
        isallowed.includes(key)
    );
    return isvalidoperation;
}


module.exports = {
    validatesignupdata,
    validateEditProfiledata,
}