const Router = require ("express").Router //EXPORTAÇÃO DO ROUTER DO PACOTE EXPRESS

const router = Router() /// INSTÂNCIA

//CRUD

router.get("/clientes" , (req, res) => {
    const respcontroller = clienteController.buscar()
    res.send(respcontroller)
})

router.post("/clientes" , (req, res) => {
    res.send("Cliente cadastrado com sucesso!")
})

router.put("/cliente:id" , (req, res) => {
    const {id} = req.params
    res.send(`Cliente atualizado com sucesso! ${id}`)
})

router.delete("/cliente:id" , (req, res) => {
    const {id} = req.params
    res.send(`Cliente removido com sucesso! ${id}`)
})

module.exports = router
