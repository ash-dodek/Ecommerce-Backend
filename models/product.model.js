const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    listedBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name:{
        type: String,
        required: true,
        trim: true
    },
    price:{
        type: Number,
        required: true
    },
    description:{
        type: String,
        required: true,
        trim: true
    },
    image:{
        type: String,
        required: true,
        trim: true
    }
})

productSchema.index({name: 'text', description: 'text'})

module.exports = mongoose.model('Product', productSchema)
