const bcrypt = require('bcrypt')
const mysql = require('mysql2')

const SALT_ROUNDS = 10

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'miniP'
})

const password = 'Admin@123'   // LOGIN PASSWORD

bcrypt.hash(password, SALT_ROUNDS, (err, hash) => {
  if (err) {
    console.error(err)
    return
  }

  const sql = `

    INSERT INTO users (name,email, password, role , mobile)
    VALUES (?, "admin@gmail.com",?, 'admin' , 6788987655)

  `

  pool.query(sql, ['admin', hash], (err, result) => {
    if (err) {
      console.error(err)
    } else {
      console.log('Admin created successfully')
    }
    process.exit()
  })
})
//we get admin pass and username using this file