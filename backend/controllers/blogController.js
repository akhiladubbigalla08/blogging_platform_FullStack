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

  const blogs = await Blog.find()
  .populate("author","name")
  .sort({createdAt:-1});

  res.json(blogs);
};

exports.getSingleBlog = async(req,res)=>{

  const blog = await Blog.findById(req.params.id)
  .populate("author","name");

  res.json(blog);
};

exports.deleteBlog = async(req,res)=>{

  const blog = await Blog.findById(req.params.id);

  if(blog.author.toString() !== req.user._id.toString()){
    return res.status(403).json({message:"Not authorized"});
  }

  await blog.deleteOne();

  res.json({message:"Blog deleted"});
};