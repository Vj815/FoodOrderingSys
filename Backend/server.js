// Core modules
const express = require('express')
const cors = require('cors')

// User-defined modules
const authorizeUser = require('./utils/authuser')
const userRouter = require('./routes/user')
const foodRouter = require('./routes/food')
const adminRouter = require('./routes/admin')
const customerRouter = require('./routes/customer')

const app = express()

// Middleware
app.use('/foodimage', express.static('foodimages'))   // serve static images
app.use(express.json())                               // parse JSON body
app.use(cors())                                       // allow cross-origin requests
app.use(authorizeUser)                                // JWT authorization

// Routers
app.use('/user', userRouter)          // signup/signin
// app.use('/food', foodRouter)          // food items
app.use('/admin', adminRouter)        // admin-only APIs
app.use('/customer', customerRouter)  // customer-only APIs

// Server start
app.listen(4000, 'localhost', () => {
    console.log(' Server started at http://localhost:4000')
})
