const express = require("express");
const router = express.Router();

const {
createBlog,
getBlogs,
getSingleBlog,
deleteBlog
} = require("../controllers/blogController");

const {protect} = require("../middleware/authMiddleware");

router.get("/",getBlogs);
router.get("/:id",getSingleBlog);

router.post("/",protect,createBlog);
router.delete("/:id",protect,deleteBlog);

module.exports = router;