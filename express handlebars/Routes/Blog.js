const express = require('express')
const path = require('path')
const Blogs = require('../Data/Blogs')

const Router = express.Router()

Router.get("/blog", (req, res)=> {
    res.render('home');
 })

Router.get("/bloghome", (req, res)=> {
    res.render('blogHome', {
        Blogs: Blogs
    });
 })

 Router.get("/bloghome/:slug", (req, res)=> {
    myBlog = Blogs.filter((e)=> {
        return e.slug = req.params.slug
    })
    res.render('blogPage', {
        title: myBlog[0].title,
        slug: myBlog[0].slug
    });
 })

module.exports = Router