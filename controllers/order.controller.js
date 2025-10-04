const Order = require('../models/order.model')
const Product = require('../models/product.model')

const getOrders = async(req, res) => {
    const {userID} = req.body

    try{
        const orders = await Order.find({userID})
        if(orders.length === 0){
            return res.status(404).json({message:"No orders found"})
        }
        return res.status(200).json(orders)
    }
    catch(err){
        console.log(err)
        return res.status(500).json({message:"Internal server Error"})
    }
}


const getOrderById = async (req, res) => {
    const {userID} = req.body
    const {orderID} = req.params

    try{
        const order = await Order.findById(orderID)
        if(order.length === 0){
            return res.status(404).json({message:"Order not found"})
        }
        return res.status(200).json(order)
    }
    catch(err){
        console.log(err)
        return res.status(500).json({message:"Internal server Error"})
    }
}


const createNewOrder = async (req, res) => {
    const {userID, productID, quantity, address} = req.body
    // we can get things like product name from the Product model
    if(!userID || !productID || !quantity || !address){
        return res.status(400).json({message:"Insufficient details provided"})
    }
    try{
        const foundProduct = await Product.findById(productID)
        if(!foundProduct){
            return res.status(404).json({message:"Product not found"})
        }
        const productName = foundProduct.name
        const price = foundProduct.price
        const newOrder = await Order.create({userID, productID, productName, quantity, totalPrice: price*quantity, address})
        return res.status(200).json(newOrder)
    }
    catch(err){
        console.log(err)
        return res.status(500).json({message:"Internal server Error"})
    }
}


const cancelOrder = async (req, res) => {
    const {userID} = req.body
    const {orderID} = req.params

    try{
        const order = await Order.findByIdAndDelete(orderID)
        if(!order){
            return res.status(404).json({message:"Order does not exist"})
        }
        return res.status(200).json({message:"Order Cancelled successfully"})

    }
    catch(err){
        console.log(err)
        return res.status(500).json({message:"Internal server Error"})
    }
}


module.exports = {getOrders, createNewOrder, getOrderById, cancelOrder}