const express = require ("express")
const app = express()
const port = 3000 


const router = require ("./routes/moduleRotule.js")
const conexao = require ("./connection/connection.js")
const table = require ("./connection/tables.js")

table.init(conexao)
router(app)

//o servidor que chama as rotas
app.listen(port, (error) => {
    if(error) {
        console.error(error)
        return
    }
    else{
        console.log("servidor rodando na porta: " + port) 
    }
})

