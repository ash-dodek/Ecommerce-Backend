const Product = require('../models/product.model')

const getAllProducts = async (req, res) => {
    const products = await Product.find()

    return res.status(200).json(products)
}

const addProduct = async (req, res) => {
    const {userID, name, price, description} = req.body
    try{

        const addedProduct = await Product.create({listedBy:userID , name, price, description, image: "Link will be added here"})
        
        res.status(200).json(addedProduct)
    }
    catch(error){
        console.log(error)
        return res.status(500).json({message:"Internal server Error"})
    }
}

const getProductById = async (req, res) => {
    const {id} = req.params

    try{
        const product = await Product.findById(id)

        if(!product){
            return res.status(404).json({message:"Product not found"})
        }

        return res.status(200).json(product)
    }
    catch(error){
        console.log(error)
        return res.status(500).json({message:"Internal server Error"})
    }
}

const searchProduct = async(req, res) => {
    const query = req.body.query
    if(!query){
        return res.status(400).json({message:"No query provided"})
    }


    try{
        const results = await Product.find({$text: {$search: query}})
        if(results.length === 0){
            return res.status(404).json({message:`0 results found for '${query}'`})
        }
        return res.status(200).json(results)
    }
    catch(error){
        console.log(error)
        return res.status(500).json({message:"Internal server Error"})
    }
}

module.exports = {getAllProducts, addProduct, getProductById, searchProduct}