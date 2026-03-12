import {useEffect,useState} from "react";
import API from "../services/api";

function Home(){

const [blogs,setBlogs] = useState([]);

useEffect(()=>{
 fetchBlogs();
},[]);

const fetchBlogs = async()=>{
 const res = await API.get("/blogs");
 setBlogs(res.data);
};

return(
<div>
<h1>Blogs</h1>

{blogs.map(blog=>(
<div key={blog._id}>
<h2>{blog.title}</h2>
<p>{blog.content}</p>
</div>
))}

</div>
);

}

export default Home;