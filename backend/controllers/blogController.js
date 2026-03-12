const Blog = require("../models/Blog");

exports.createBlog = async(req,res)=>{

 const blog = await Blog.create({
  title:req.body.title,
  content:req.body.content,
  author:req.user._id
 });

 res.json(blog);

};

exports.getBlogs = async(req,res)=>{

 const blogs = await Blog.find().populate("author","name");

 res.json(blogs);

};