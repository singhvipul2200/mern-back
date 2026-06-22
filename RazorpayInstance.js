const Razorpay = require("razorpay");

let _instance = null;

function getRazorpayInstance() {
    if (!_instance) {
        const key_id = process.env.RAZORPAY_KEY;
        const key_secret = process.env.RAZORPAY_SECRET;

        if (!key_id || !key_secret) {
            throw new Error(
                "Razorpay credentials missing. Set RAZORPAY_KEY and RAZORPAY_SECRET in your .env file."
            );
        }

        _instance = new Razorpay({ key_id, key_secret });
    }
    return _instance;
}

module.exports = getRazorpayInstance;