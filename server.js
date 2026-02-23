try {
  process.loadEnvFile()
} catch (error) {
  console.log(".env file not found")
}

const express = require('express')
const app = express()
const port = process.env.PORT || 5005

// configurations
const morgan = require("morgan")
app.use( morgan("dev") )

// indicate where the static files are
app.use(express.static("public"))

// Middewares
function myMiddleware (req, res, next) {
  // console.log("This will always be executed when a client contacts the server!")

  // - checking authentication
  // - record user behaviour
  // - check erros in data

  next() // after executing the middle, moves the request to the next connected route
} 

function bookMiddleware(req, res, next) {
  // console.log("running some checks only for the books routes")
  next()
}

app.use( myMiddleware ) // when any requests enters, run this function

app.get('/', (req, res) => {
  res.send('Hello World from an express server!')
})

app.get("/potatoes", (req, res) => {
  res.send("Here, have a potato!")
})

const allBooks = require("./data/books.json")
app.get("/books", bookMiddleware, (req, res) => {
  res.json(allBooks)
})

// route that, when called, sends a random book.
app.get("/random-book", bookMiddleware, (req, res) => {
  let randomBook = allBooks[ Math.floor( Math.random() * allBooks.length ) ]
  res.json(randomBook)
})


app.get("/home", (req, res) => {
  console.log(__dirname)
  res.sendFile(__dirname + "/views/index.html")
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})