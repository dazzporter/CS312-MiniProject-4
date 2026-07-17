const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const blogsPath = path.join(__dirname, '../data/blogs.json');

// Helper function to read blogs
const readBlogs = () => {
  try {
    const data = fs.readFileSync(blogsPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Helper function to write blogs
const writeBlogs = (blogs) => {
  fs.writeFileSync(blogsPath, JSON.stringify(blogs, null, 2));
};

// Get all blogs
router.get('/', (req, res) => {
  try {
    const blogs = readBlogs();
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get a single blog
router.get('/:id', (req, res) => {
  try {
    const blogs = readBlogs();
    const blog = blogs.find(b => b.id === req.params.id);
    
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create a new blog
router.post('/', (req, res) => {
  try {
    const { title, body, author_id, author_name } = req.body;

    if (!title || !body || !author_id || !author_name) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const blogs = readBlogs();
    
    const newBlog = {
      id: Date.now().toString(),
      title,
      body,
      author_id,
      author_name,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    blogs.push(newBlog);
    writeBlogs(blogs);

    res.status(201).json(newBlog);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update a blog
router.put('/:id', (req, res) => {
  try {
    const { title, body, author_id } = req.body;

    if (!title || !body || !author_id) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const blogs = readBlogs();
    const blogIndex = blogs.findIndex(b => b.id === req.params.id);

    if (blogIndex === -1) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    // Check if user is the author
    if (blogs[blogIndex].author_id !== author_id) {
      return res.status(403).json({ error: 'You can only edit your own posts' });
    }

    blogs[blogIndex] = {
      ...blogs[blogIndex],
      title,
      body,
      updated_at: new Date().toISOString()
    };

    writeBlogs(blogs);

    res.status(200).json(blogs[blogIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete a blog
router.delete('/:id', (req, res) => {
  try {
    const { author_id } = req.body;

    if (!author_id) {
      return res.status(400).json({ error: 'Author ID is required' });
    }

    const blogs = readBlogs();
    const blogIndex = blogs.findIndex(b => b.id === req.params.id);

    if (blogIndex === -1) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    // Check if user is the author
    if (blogs[blogIndex].author_id !== author_id) {
      return res.status(403).json({ error: 'You can only delete your own posts' });
    }

    blogs.splice(blogIndex, 1);
    writeBlogs(blogs);

    res.status(200).json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
