const express = require("express")
const TaskRouter = require('./routes/task.routes')

const app = express()
app.use(express.json())

app.use('/api', TaskRouter)


module.exports = app