const express = require('express')
const { getOrders, createNewOrder, getOrderById, cancelOrder } = require('../controllers/order.controller')
const { authenticateUser } = require('../middlewares/authentication')

const router = express.Router()

// /order route
router.get('/myorders', authenticateUser, getOrders)

router.post('/neworder', authenticateUser, createNewOrder)

router.get('/get/:orderID', authenticateUser, getOrderById)

router.delete('/cancel/:orderID', authenticateUser, cancelOrder)

module.exports = router