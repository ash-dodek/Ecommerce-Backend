const Cart = require('../models/cart.model')
const Product = require('../models/product.model')
const User = require('../models/user.model')

const getCartProducts = async (req, res) => {
    const {userID} = req.body
    if(!userID){
        return res.status(403).json({message:"Invalid Request: no user id provided"})
    }
    try{
        const cartOfUser = await Cart.find({userID})
        if(cartOfUser.length === 0){
            return res.status(404).json({message:"Cart is empty"})
        }
        return res.status(200).json(cartOfUser)
    }
    catch(err){
        console.log(err)
        return res.status(500).json({message:"Internal server Error"})
    }
}


const addToCart = async (req, res) => {
    const {userID, productID, quantity} = req.body
    if(!userID || !productID || quantity < 1){
        return res.status(400).json({message:"Bad Request: Insufficient details provided"})
    }
    try {
        const userCart = await Cart.findOne({userID})
        userCart.items.push({productID, quantity})
        const updatedCart = await userCart.save()
        return res.status(200).json(updatedCart)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal server Error"})
    }
}


const removeFromCart = async (req, res) => {
    const {userID, productID} = req.body
    if(!userID || !productID){
        return res.status(400).json({message:"Bad Request: Insufficient details provided"})
    }
    try {
        const userCart = await Cart.findOne({userID})
        userCart.items = userCart.items.filter(item => item.productID.toString() !== productID)
        const updatedCart = await userCart.save()
        return res.status(200).json(updatedCart)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal server Error"})
    }
}


module.exports = {getCartProducts, addToCart, removeFromCart}