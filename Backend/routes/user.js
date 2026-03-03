const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const pool = require('../utils/db')
const result = require('../utils/result')
const config = require('../utils/config')

const router = express.Router()

// Get all users (admin only, protect later)
// router.get('/', (req, res) => {
//     const sql = 'SELECT * FROM users'
//     pool.query(sql, (err, data) => {
//         res.send(result.createResult(err, data))
//     })
// })

// Signin
router.post('/signin', (req, res) => {
    const { email, password } = req.body
    const sql = `SELECT * FROM users WHERE email = ?`

    pool.query(sql, [email], (err, data) => {
        if (err) return res.send(result.createResult(err))
        if (data.length === 0) return res.send(result.createResult("Invalid Email"))

        const user = data[0]

        bcrypt.compare(password, user.password, (err, passwordStatus) => {
            if (passwordStatus) {
                const payload = { uid: user.uid, role: user.role }
                const token = jwt.sign(payload, config.SECRET, { expiresIn: '1h' })

                const responseUser = {
                    token,
                    name: user.name,
                    email: user.email,
                    mobile: user.mobile,
                    role: user.role
                }

                res.send(result.createResult(null, responseUser))
            } else {
                res.send(result.createResult('Invalid Password'))
            }
        })
    })
})

// Signup
router.post('/signup', (req, res) => {
    const { name, email, mobile, password } = req.body
    const sql = `INSERT INTO users(name, email, password, mobile) VALUES(?, ?, ?, ?)`
    const role = "customer"

    bcrypt.hash(password, config.SALT_ROUND, (err, hashedPassword) => {
        if (hashedPassword) {
            pool.query(sql, [name, email, hashedPassword, mobile, role ], (err, data) => {
                res.send(result.createResult(err, data))
            })
        } else {
            res.send(result.createResult(err))
        }
    })
})

// Profile
router.get('/profile', (req, res) => {
    const uid = req.uid
    const sql = `SELECT * FROM users WHERE uid = ?`
    pool.query(sql, [uid], (err, data) => {
        if (err) return res.send(result.createResult(err))

        const user = {
            name: data[0].name,
            email: data[0].email,
            mobile: data[0].mobile,
            role: data[0].role
        }
        res.send(result.createResult(null, user))
    })
})

// Update mobile
router.put('/updateMobile', (req, res) => {
    const { mobile } = req.body
    const uid = req.uid
    const sql = `UPDATE users SET mobile = ? WHERE uid = ?`
    pool.query(sql, [mobile, uid], (err, data) => {
        res.send(result.createResult(err, data))
    })
})

// Delete user
// router.delete('/', (req, res) => {
//     const { uid } = req.body
//     const sql = `DELETE FROM users WHERE uid = ?`
//     pool.query(sql, [uid], (err, data) => {
//         res.send(result.createResult(err, data))
//     })
// })

module.exports = router
