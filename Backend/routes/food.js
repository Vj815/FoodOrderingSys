// const fs = require('fs')
// const express = require('express')
// const multer = require('multer')

// const pool = require('../utils/db')
// const result = require('../utils/result')

// const router = express.Router()

// // Middleware: allow only admins
// router.use((req, res, next) => {
//     if (req.role !== 'admin') {
//         return res.send(result.createResult('Access Denied: Admins only'))
//     }
//     next()
// })

// // Multer config: store uploaded images in "foodimages" folder
// const upload = multer({ dest: 'foodimages' })

// // Add Food Item (with image upload)
// router.post('/food', upload.single('image'), (req, res) => {
//     const { name, price, description } = req.body

//     // Rename uploaded file to have .jpg extension
//     const image = req.file.filename + '.jpg'
//     const oldPath = req.file.path
//     const newPath = oldPath + '.jpg'

//     fs.rename(oldPath, newPath, (err) => {
//         if (err) console.error('File rename error:', err)
//     })

//     const sql = `INSERT INTO fooditems(name, price, description, image) VALUES (?, ?, ?, ?)`
//     pool.query(sql, [name, price, description, image], (err, data) => {
//         res.send(result.createResult(err, data))
//     })
// })

// //  Get All Food Items
// router.get('/food', (req, res) => {
//     const sql = `SELECT * FROM fooditems`
//     pool.query(sql, (err, data) => {
//         res.send(result.createResult(err, data))
//     })
// })

// //  Update Food Item
// router.put('/food/:fid', (req, res) => {
//     const { fid } = req.params
//     const { name, price, description } = req.body

//     const sql = `UPDATE fooditems SET name=?, price=?, description=? WHERE fid=?`
//     pool.query(sql, [name, price, description, fid], (err, data) => {
//         res.send(result.createResult(err, data))
//     })
// })

// //  Delete Food Item
// router.delete('/food/:fid', (req, res) => {
//     const { fid } = req.params
//     const sql = `DELETE FROM fooditems WHERE fid=?`
//     pool.query(sql, [fid], (err, data) => {
//         res.send(result.createResult(err, data))
//     })
// })

// module.exports = router
