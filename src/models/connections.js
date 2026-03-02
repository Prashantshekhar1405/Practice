const mongoose = require("mongoose");

const ConnectionSchema = new mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref : "User",
      require: true,
    },
    toUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref : "User",
      require: true,
    },
    status: {
        type : String ,
        require : true , 
        enum : {
            values : ["ignored" , "accepted" , "rejected" , "interested"] ,
            message : `{values} is not supported` 
        },
    },
  },
  {
    timestamps: true,
  },
);


ConnectionSchema.index({
    fromUserId : 1 ,
    toUserId :  1,
});

const ConnectionRequestModel =  new mongoose.model(
    "ConnectionRequest" ,
    ConnectionSchema
);

module.exports = ConnectionRequestModel;
