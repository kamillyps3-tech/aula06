const mysql = require ("mysql")

const connection = mysql.createConnection({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "ifto#25",
    database: "Crud"
})

module.exports = connection
