
const express = require('express')
const path = require('path')
const Blogs = require('../Data/Blogs')

const Router = express.Router()

Router.get("/", (req, res)=> {
    res.sendFile(path.join(__dirname, '../views/index.html'))
})

Router.get("/blog", (req, res)=> {
    Blogs.forEach(e => {
       console.log(e.title)
    });
    res.sendFile(path.join(__dirname, '../views/blogHome.html'))
})

Router.get("/blogpost/:slug", (req, res)=> {
    const myBlog = Blogs.filter((e)=> {
        return e.slug == req.params.slug
    })
    console.log(myBlog)
    res.sendFile(path.join(__dirname, '../views/blogPage.html'))
})

module.exports = Router