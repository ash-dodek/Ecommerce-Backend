const Razorpay = require('razorpay')
const Product = require('../models/product.model')
const Order = require('../models/order.model')
const crypto = require('crypto')
const razorApi = 'https://api.razorpay.com/v1/payments'


const createOrder = async (req, res) => {
    const {userID, productID, quantity, address} = req.body
    if(!userID || !productID || !quantity || !address){
        return res.status(400).json({message:"Insufficient details provided"})
    }
    // productID can be used to get details about the product

    try{
        const foundProduct = await Product.findById(productID)
        if(!foundProduct){
            return res.status(404).json({message:`Product not found`})
        }
        
        const productName = foundProduct.name
        const totalPrice = foundProduct.price * quantity

        // making a new order entry in db, we ill update razorpay id after the payment is successful
        const newOrder = await Order.create({
            userID, 
            productID, 
            productName, 
            quantity, 
            totalPrice, 
            address,
        })

        const options = {
            amount: totalPrice * 100,
            currency: 'INR',
            receipt: newOrder._id.toString(), //_id of the order
        }

        const razorpayInstance = new Razorpay({
            key_id: process.env.RZP_KEY_ID,
            key_secret: process.env.RZP_KEY_SECRET
        })

        razorpayInstance.orders.create(options, async (err, order) => {
            if(err) {
                return res.status(err.statusCode).json({error: 'An error occured while making the payment'})
            }
            
            newOrder.razorpayOrderID = order.id
            await newOrder.save()

            res.json(newOrder)
        })
    }
     catch (error) {
        console.log(error)
        res.status(500).json({error: 'An error occured while making the payment'})
    }
}


const verifyPayment = async (req, res) => {
    const {orderID, razorpayPaymentID, razorpaySignature} = req.body
    if(!orderID || !razorpayPaymentID){
        return res.status(400).json({message:"Insufficient details provided"})
    }
    const generatedSignature = await crypto.createHmac("sha256", process.env.RZP_KEY_SECRET)
    .update(orderID + "|" + razorpayPaymentID)
    .digest("hex")


    const order = await Order.findById(orderID)
    if(!order){
        return res.status(404).json({message:"Order not found"})
    }
    // if signature not matching, fail the order
    if(generatedSignature !== razorpaySignature){
        order.status = 'failed'
        await order.save()
        return res.status(403).json({message:"Payment verification failed: Invalid signature"})
    }
    order.status = 'paid'
    await order.save()
    res.status(200).json({message:"Payment successful"}) 
}

module.exports = {createOrder, verifyPayment}