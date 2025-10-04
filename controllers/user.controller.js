const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const User = require('../models/user.model')
const Cart = require('../models/cart.model')
const {Auth} = require('two-step-auth')

const registerUser = async(req, res) => {
    try {
        const {name, email, password} = req.body
        const ifExists = await User.findOne({email})
        if(ifExists){
            return res.status(400).json({message: "User already exists"})
        }

        const createdUser = await User.create({
            name,
            email,
            password
        })
        
        // creating empty cart of a user
        const createdCart = await Cart.create({
            userID: createdUser._id, 
            items: []
        })
        if(!createdCart){
            return res.status(500).json({message: "Internal Server Error->Cart could not be created"})
        }
        const refreshToken = await createdUser.generateRefreshToken()

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            sameSite: 'None',
            secure: process.env.NODE_ENV == 'production',
            maxAge: 19 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json(createdUser)

    } catch (error) {
        console.log(error)
        res.status(500).json({message: "Internal Server Error"})
    }
}

const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body
        const foundUser = await User.findOne({email})
        if(!foundUser){
            return res.status(404).json({message: "User not found"})
        }

        if(await bcrypt.compare(password, foundUser.password)){
            const refreshToken = await foundUser.generateRefreshToken()
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                sameSite: 'None',
                secure: process.env.NODE_ENV == 'production',
                /*
                the NODE_ENV == production here is used for:
                when app is in prod,
                secure: true is set, in dev mode, its false
                */
                maxAge: 19 * 24 * 60 * 60 * 1000
            })
            return res.status(200).json(foundUser)
        }
        else{
            return res.status(400).json({message: "Invalid credentials"})
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({message: "Internal Server Error"})
    }
}

const getUser = async (req, res) => {
    const {userID} = req.body
    if(!userID){
        res.status(400).json({message: "Some Error occured"})
    }
    try {
        const foundUser = await User.findById(userID)
        if(!foundUser) {
            return res.status(404).json({message: "User not found"})
        }

        return res.status(200).json(foundUser)

    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Internal Server Error"})
    }
}


const logoutUser = async (req, res) => {
    
    res.clearCookie('refreshToken', {
        httpOnly: true,
        sameSite: 'None',
        secure: process.env.NODE_ENV == 'production'
    })
    res.status(200).json({message: "Logged out"})
}

module.exports = {registerUser, loginUser, getUser, logoutUser}