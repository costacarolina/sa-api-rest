const express = require('express')
const app = express()

app.use(express.json())

const tarefas = [
    {
        id: 1,
        título: "Tarefa 1",
        descricao: "Entregar até 11h30!",
        status: "pendente"
    }
]

app.get("/tarefas", (req, res) => {
    return res.json(tarefas)
})

// Criar nova tarefa
app.post("/tarefas", (req,  res) => {
 
    const tituloNovo = req.body.titulo
    const descricaoNovo = req.body.descricao
    const statusNovo = req.body.status
 
    if (!tituloNovo || !descricaoNovo || !statusNovo){
        return res.status(400).json({ erro: "São obrigatórios todos os requisitos!"})
    }
   
    const novaTarefa = {
        id: tarefas.length + 1,
        titulo: tituloNovo,
        descricao: descricaoNovo,
        status: statusNovo
    }
    tarefas.push(novaTarefa)
    res.status(201).send()
})


app.get("/tarefas/:id", (req, res) => {
    const id = parseInt(req.params.id)
 
    const tarefas = tarefas.find(p => p.id == id)
 
    if (!tarefas) {
        return res.status(404).json("Tarefa não encontrada!")
    }
 
    return res.json(tarefas)
})

app.delete("/tarefas/:id", (req, res) => {
    const id = parseInt(req.params.id)
 
    const index = tarefas.findIndex(p => p.id == id)
 
    const tarefasRemovida = tarefasRemovida.splice(index, 1)
    return res.status(204).json("Tarefa deletada com sucesso")
})

app.listen(3000, function () {
    console.log("Servidor rodando na porta http://localhost:3000")
})