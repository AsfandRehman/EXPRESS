import cors from 'cors'
import express from 'express'



const app = express()
const port = 1234

app.use(express.json()) // request.body 
app.use(cors())


// const port = process.env.PORT || 1234

function randomNumber() {
    return Math.floor(Math.random() * 1000000000)
}


let users = []

app.post("/user", (req,res)=> {
    console.log(req.body)

    let newUser = {
        id: randomNumber(),
        fullname: req.body.fullname,
        username: req.body.username,
        password: req.body.password
    }
    users.push(newUser)
    res.status(201).send("user is created")
})

app.get("/users", (req,res)=> {
    res.send(users)
})

app.listen(port, ()=> {
    console.log(`port is running in ${port}`)
})