const clienteModel = require ("../models/clienteModel")

class clienteController {
    buscar(){
        return clienteModel.listar()
    }

    criar(){
        return "criação realizada com sucesso."
    }

    alterar(){
        return "alterando o cliente com o código" + id + "com"
    }
}