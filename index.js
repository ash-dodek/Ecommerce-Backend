const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const cookieParser = require('cookie-parser')

require('dotenv').config()


const app = express()
app.use(cors())
app.use(express.json())
app.use(cookieParser())

app.use('/user', require('./routes/user.routes'))
app.use('/products', require('./routes/products.routes'))
app.use('/order', require('./routes/orders.routes'))
app.use('/cart', require('./routes/cart.routes'))
app.use('/payments', require('./routes/payment.routes'))

const PORT = process.env.PORT || 3000

mongoose.connect(`mongodb+srv://sampleBase:${process.env.DB_PASSWORD}@cluster0.oqumgie.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=Cluster0`)
.then(() => {
    app.listen(PORT, process.env.HOSTNAME, () => {
        console.log(`--------> Connected to the database and server running at http://localhost:${PORT}/ <--------\n`)
    })
})


