// first make folder then open terminal 
// write npm init
// it will install package.json
// then write npm install express
// write functions in index.js then
// in the terminal write
// node .\index.js
// every time we update our index.js we need to write (node .\index.js) again in the terminal
// to close the previous terminal we select ctrl+c
// install npm i nodemon to avoid the restart of terminal



const express = require('express')
const app = express();
const port = 3333;


app.get("/", (req,res)=> {
    res.send("its home page")
    console.log("its home page")
})

app.get("/about", (req,res)=> {
    res.send("its about page")
    console.log("its about page")
})
app.get("/contact", (req,res)=> {
    res.send("its contact page asfand")
    console.log("its contact page asfand")
})


app.listen(port, ()=> {
    console.log(`server is running on port ${port}`)
})

