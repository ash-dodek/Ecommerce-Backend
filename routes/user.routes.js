const express = require('express')
const User = require('../models/user.model')
const { registerUser, loginUser, getUser, logoutUser } = require('../controllers/user.controller')
const { authenticateUser } = require('../middlewares/authentication')
const router = express.Router()

// /user/route-name

router.post('/register', registerUser)

router.get('/login', loginUser)

router.get('/profile', authenticateUser, getUser)

router.get('/logout', authenticateUser, logoutUser)


module.exports = router