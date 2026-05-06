const connection = require ("../connection/connection")

class clienteModel{
    listar(){
        const sql = "select * from clientes"

        return new Promise ((resolve, reject) => {
          connection.query(sql, {}, (error, resposta) => {
      
            if(error){
                console.log("Ocorreu um erro na consulta.")
                reject(error)
            }
            
            console.log("Consulta realizada com sucesso.")
            resolve(resposta)    

          })

        })
    }
}
module.exports = new clienteModel()