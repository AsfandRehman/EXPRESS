const express = require('express')
const app = express()
const port = 1122


const joke = [{
    name1:"ali",
    roll:24
}]

app.get("/", (req,res)=> {
    res.send(joke)
})

app.get("/about", (req,res)=> {
    res.status(201).send({
        name2: "ahmed",
        roll: 12
    })
})

app.listen(port, ()=> {
    console.log(`port is running in ${port}`)
})
