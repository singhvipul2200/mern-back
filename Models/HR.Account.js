const mongoose=require("mongoose");

const Hrschema=new mongoose.Schema({
    FullName:{
        type:String,
        required:true
    },
    Email:{
        type:String,
        required:true,
        unique:true
    },
    Password:{
        type:String,
        required:true
    },
    Status:{
        type: String,
        default: "Active",
        enum: ["Active", "Inactive"],
    },
    MobileNumber:{
        type:String,
        required:true,
        unique:true
    },
    createdAt:{
        type: Date,
        default: Date.now
    },
    ExpireOn: {
    type: Date,
    default: () => {
        const date = new Date();
        date.setFullYear(date.getFullYear() + 1);
        return date;
        }
    },
    LastLogin:{
        type: Date,
        default: null
    }
});

module.exports=mongoose.model("HR",Hrschema);
