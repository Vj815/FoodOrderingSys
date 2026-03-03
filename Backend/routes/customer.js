const express = require('express')
const pool = require('../utils/db')
const result = require('../utils/result')

const router = express.Router()

// Middleware to check customer role
router.use((req, res, next) => {
    if (req.role !== 'customer') {
        return res.send(result.createResult('Access Denied: Customers only'))
    }
    next()
})

// Customer dashboard
router.get('/dashboard', (req, res) => {
    res.send(result.createResult(null, { message: 'Welcome Customer!' }))
})

// View available food items
router.get('/food', (req, res) => {
    const sql = 'SELECT * FROM foodItems'
    pool.query(sql, (err, data) => {
        res.send(result.createResult(err, data))
    })
})

// Place an order
router.post('/order', (req, res) => {
    const uid = req.uid
    const { total_amount, foodItems } = req.body
    const sql1 = `INSERT INTO orders(uid,total_amount) values(?,?)`
    const sql2 = `INSERT INTO orderdetails(oid,fid,quantity) VALUES(?,?,?)`
    pool.query(sql1, [uid, total_amount], (error, data) => {
        if (data) {
            const oid = data.insertId
            for (const f of foodItems)
                pool.query(sql2, [oid, f.fid, f.quantity], (error, data) => { })
        }
        res.send(result.createResult(error, data))
    })
})

router.get('/order', (req, res) => {
    const uid = req.uid
    const sql = `SELECT oid, cast(Date(odate) as char) odate,total_amount,status FROM orders WHERE uid = ?`
    // const sql =
    //     `SELECT o.oid,o.total_amount,o.deldate,o.status,d.fid,d.quantity,f.name FROM orders o 
    //     INNER JOIN orderdetails d ON o.oid = d.oid
    //     INNER JOIN fooditems f ON d.fid = f.fid 
    //     WHERE uid = ?`
    pool.query(sql, [uid], (error, data) => {
        res.send(result.createResult(error, data))
    })
})

router.put('/order', (req, res) => {
    const { oid, status } = req.body
    const sql = `UPDATE orders SET status = ? WHERE oid = ?`
    pool.query(sql, [status, oid], (error, data) => {
        res.send(result.createResult(error, data))
    })
})

module.exports = router
