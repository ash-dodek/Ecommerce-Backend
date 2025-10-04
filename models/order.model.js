const mongoose = require('mongoose')


const orderSchema = new mongoose.Schema({
    // and the _id here is the product id of this order
    userID:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    productID:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    razorpayOrderID:{
        type: String,
        //didnt do it required, as we wil be updating the order with this id after the payment is successful from razorpay's end
    },
    status:{
        type: String,
        default: 'unpaid'
    },
    productName:{
        type: String,
        required: true
    },
    quantity:{
        type: Number,
        required: true
    },
    totalPrice:{
        type: Number,
        required: true
    },
    address:{
        type: String,
        required: true
    },
}, {timestamps: true})

const Order = mongoose.model('Order', orderSchema)
module.exports = Order