const jwt = require('jsonwebtoken')
const result = require('./result')
const config = require('./config')

function authorizeUser(req, res, next) {
    const url = req.url

    // Public routes (no token required)
    if (url === '/user/signin' || url === '/user/signup') {
        return next()
    }
    if (url === '/food' && req.method === 'GET') {
        return next()
    }

    // Protected routes
    const token = req.headers.token
    if (!token) {
        return res.send(result.createResult('Token is Missing'))
    }

    try {
        const payload = jwt.verify(token, config.SECRET)
        req.uid = payload.uid
        req.role = payload.role   // attach role to request
        next()
    } catch (ex) {
        res.send(result.createResult('Invalid Token'))
    }
}

module.exports = authorizeUser
