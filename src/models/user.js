const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const UserSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 15,
    },
    lastName: {
      type: String,
      required: true,
      minLength: 3,
      maxLenth: 15,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate(value) {
        if(!validator.isEmail(value)) {
            throw new Error("Invalid email address" + value);
        }
      }
    },
    password: {
      type: String,
      required: true,
      validate(value) {
        if(!validator.isStrongPassword(value)) {
            throw new Error("please use strong Password");
        }
      }
    },
    gender : {
        type : String,
        // this validator function will only run when new is formed , by default , but to run it also on updates , you have to add 
        // runValidtor : true , to the api where you are requisting the user to update 
        
        validate(value) {
            if(!["male" , "female" , "Others"].includes(value)) {
                throw new Error("this is not valid gender");
            }
        }
    },
    about: {
      type: String,
      default: "this is the about section of the person ",
    },
    photourl : {
      type : String,
      default : "https://documents.iplt20.com/ipl/IPLHeadshot2025/2.png",
    },
  },
  {
    timestamps: true,
  },
);

UserSchema.methods.getJWT = async function() {
  const user = this;
  const token = await jwt.sign({_id : user._id} , process.env.SECRECT_KEY);
  return token;
};

UserSchema.methods.validatePassword = async function(passwordInputByUser) {
  const user = this;
  const passwordhash = user.password;
  const ispasswordvalid = await bcrypt.compare(
    passwordInputByUser , passwordhash
  );
  return ispasswordvalid;
}

module.exports = mongoose.model("User", UserSchema);
