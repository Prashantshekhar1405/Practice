const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 3,
      maxLenth: 15,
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
    },
    password: {
      type: String,
      required: true,
    },
    gender : {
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
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", UserSchema);
