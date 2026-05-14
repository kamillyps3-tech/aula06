const Router = require ("express").Router //EXPORTAÇÃO DO ROUTER DO PACOTE EXPRESS

const router = Router() /// INSTÂNCIA

//CRUD

router.get("/clientes" , (req, res) => {
   const respcontroller = clienteController.buscar()

    respcontroller.then(clientes => res.status(200).json(clientes))
            .catch(error => res.status(400).json(error.message) )
})

router.post("/clientes" , (req, res) => {
    const novoCliente = req.body
    const cliente = clienteController.criar(novoCliente)

    cliente.then(clienteInserido => res.status(201).json(clienteInserido))
            .catch(error => res.status(400).json(error.message) )
})

router.put("/cliente:id" , (req, res) => {
    const {id} = req.params
    const clienteAtualizado = req.body
    const clienteAtualizar  = clienteController.alterar (clienteAtualizado, id)
    
    clienteAtualizado.then(resultAtualizado => res.status(201).json(resultAtualizado))
            .catch(error => res.status(400).json(error.message) )
})

router.delete("/cliente:id" , (req, res) => {
    const {id} = req.params
    const clienteDeletado = req.body
    const clienteDeletar = clienteController.apagar(clienteDeletado, id)

    clienteDeletar.then(clienteDeletado => res.status(200).json(clienteDeletado))
            .catch(error => res.status(400).json(error.message))
})

module.exports = router
