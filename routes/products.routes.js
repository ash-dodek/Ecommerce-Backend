const express = require('express')
const { authenticateUser} = require('../middlewares/authentication')
const { getAllProducts, addProduct, getProductById, searchProduct } = require('../controllers/product.controller')
const router= express.Router()


router.get('/get', authenticateUser, getAllProducts)

router.post('/add', authenticateUser, addProduct)

router.get('/get/:id', authenticateUser, getProductById)

router.get('/search', authenticateUser, searchProduct)

module.exports = router