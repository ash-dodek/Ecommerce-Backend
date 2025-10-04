const express = require('express')
const router = express.Router()
const { createOrder, verifyPayment } = require('../controllers/payments.controller')
const {authenticateUser} = require('../middlewares/authentication')

router.post('/create-order', authenticateUser, createOrder)

router.get('/verify-payment', authenticateUser, verifyPayment)

module.exports = router