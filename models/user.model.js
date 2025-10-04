const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    adminRights:{
        type: Boolean,
        default: false
    },
    password:{
        type: String,
        required: true,
        trim: true
    }
})

userSchema.pre('save', async function(next){
    if(!this.isModified('password')){
        return next()
    }
    else{
        this.password = await bcrypt.hash(this.password, 10);
        return next()
    }
})

userSchema.methods.generateRefreshToken = async function(){
    try{
        return jwt.sign(
            {
                userID: this._id.toString()
            }, 
            process.env.JWT_RF_SECRET, 
            {expiresIn: '19d'}
        )
    }
    catch(error){
        console.log(error)
    }
}

const User = mongoose.model('User', userSchema)
module.exports = User