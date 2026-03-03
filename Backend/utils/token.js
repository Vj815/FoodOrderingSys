const jwt = require('jsonwebtoken')
const config = require('./config')
const result = require('./result')

function generateToken(user) {
    // user object should contain uid and role
    const payload = {
        uid: user.uid,
        role: user.role
    }

    // Token expires in 1 hour
    const token = jwt.sign(payload, config.SECRET, { expiresIn: '1h' })

    return result.createResult(null, { token })
}

module.exports = { generateToken }
