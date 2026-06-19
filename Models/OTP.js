const mongoose = require('mongoose');
const mailSender = require('../Config/MailSender');
const {otpVerificationEmail} = require("../MailTemplates/OTPsender");
const OTP = new mongoose.Schema({
   email:{
    type:String,
    required:true,
   },
   otp:{
    type:String,
    required:true,
   },
   createdAt:{
        type:Date,
        default:Date.now(),
        expires: 5*60*60,
    },  
});

//email sender pre middleware
const sendVerificationemail = async (email,otp) => {
    try{
        const htmlTemplate = otpVerificationEmail(email,otp);
        const verifyresponse = await mailSender(email,"Verification Email From HireEdge",htmlTemplate);
        console.log("THIS IS THE RESPONSE OF VERIFYEMAIL",verifyresponse);
    }
    catch(error){
        console.log("ERROR OCCURED IN SENDING SIGNUP EMAIL",error);
    }
};

OTP.pre("save",async function(next){
    await sendVerificationemail(this.email,this.otp);
    next();

});

module.exports = mongoose.model("OTP", OTP);
