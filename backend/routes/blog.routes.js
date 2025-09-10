import express from 'express';
import { deleteBlog, getBlogs, postBlog, updateBlog } from '../controllers/blog.controller.js';
const router = express.Router();


router.get('/', getBlogs);
router.post('/', postBlog);
router.put('/:id', updateBlog);
router.delete('/:id', deleteBlog);

export default router;