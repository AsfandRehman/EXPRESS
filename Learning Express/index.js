
const express = require('express')
const path = require('path')
const app = express()
const port = 3000

const Middleware = (req, res, next)=> {
    console.log(req)
    next()
}

app.use(express.static(path.join(__dirname, 'public')))
app.use(Middleware)

app.get('/hello/:name', (req, res) => {
    res.send('Hello World!' + req.params.name)
  })

app.get('/about', (req, res) => {
 // res.send('Hello World!')
 // res.sendFile(path.join(__dirname, 'index.html'))
 // res.status(500)  own choice
 res.json({"harry": 34})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})