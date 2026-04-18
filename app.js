const express = require('express')
const {open} = require('sqlite')
const sqlite3 = require('sqlite3')
const path = require('path')

const app = express()
app.use(express.json())

const dbPath = path.join(__dirname, 'todoApplication.db')
let db = null

const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    })

    app.listen('3000', () => {
      console.log('Server Running at http://localhost:3000/')
    })
  } catch (e) {
    console.log(`DB ERROR: ${e.message}`)
    process.exit(1)
  }
}
initializeDBAndServer()

// API-1 (GET METHOD)
app.get('/todos/', async (request, response) => {
  const {status, priority, search_q = ''} = request.query

  let query = `
  SELECT * FROM todo
  WHERE todo like '%${search_q}%'
  `

  if (status !== undefined) {
    query += ` AND status = '${status}' `
  }
  if (priority !== undefined) {
    query += ` AND priority = '${priority}'`
  }

  const todo = await db.all(query)
  response.send(todo)
})

// API 2 (GET METHOD) --> Returns a specific todo based on the todo ID
app.get('/todos/:todoId/', async (request, response) => {
  const {todoId} = request.params

  const todoQuery = `
  SELECT * FROM todo
  WHERE id = ?
  `
  const todo = await db.get(todoQuery, [todoId])
  response.send(todo)
})

// API-3 (POST METHOD) -->Returns a specific todo based on the todo ID
app.post('/todos/', async (request, response) => {
  const {id, todo, priority, status} = request.body

  const createTodoQuery = `
  INSERT INTO todo(id,todo,priority,status)
  VALUES (?,?,?,?)
  `
  const todos = await db.run(createTodoQuery, [id, todo, priority, status])
  response.send('Todo Successfully Added')
})

// API-4 (PUT METHOD) -->
app.put('/todos/:todoId/', async (request, response) => {
  const {todoId} = request.params
  const {status, priority, todo} = request.body

  let query = ''
  let message = ''
  if (status !== undefined) {
    query = `
      UPDATE todo
      SET status =?
      WHERE id = ?
    `
    message = 'Status Updated'
    await db.run(query, [status, todoId])
  } else if (priority !== undefined) {
    query = `
      UPDATE todo
      SET priority = ?
      WHERE id  = ?
    `
    message = 'Priority Updated'
    await db.run(query, [priority, todoId])
  } else if (todo !== undefined) {
    query = `
      UPDATE todo
      SET todo = ?
      WHERE id = ?
    `
    message = 'Todo Updated'
    await db.run(query, [todo, todoId])
  }
  response.send(message)
})

// API-5 (DELETE METHOD) -->
app.delete('/todos/:todoId/', async (request, response) => {
  const {todoId} = request.params
  const deleteTodoQuery = `
    DELETE from todo 
    WHERE id = ?
  `
  await db.run(deleteTodoQuery, [todoId])
  response.send('Todo Deleted')
})

module.exports = app
