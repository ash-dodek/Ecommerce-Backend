const express = require('express')
const { authenticateUser } = require('../middlewares/authentication')
const { getCartProducts, addToCart, removeFromCart } = require('../controllers/cart.controller')

const router = express.Router()

router.get('/getall', authenticateUser, getCartProducts)

router.post('/add', authenticateUser, addToCart)

router.delete('/remove', authenticateUser, removeFromCart)

module.exports = router