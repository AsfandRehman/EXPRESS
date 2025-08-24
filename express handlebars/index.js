const express = require('express')
const { engine } = require('express-handlebars');
const path = require('path')

const app = express()
const port = 3010

app.engine('handlebars', engine());
app.set('view engine', 'handlebars'); 

app.use(express.static(path.join(__dirname, "Static")))
app.use('/', require(path.join(__dirname, "Routes/Blog.js")))

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})