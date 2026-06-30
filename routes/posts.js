const express = require('express');
const router = express.Router();

// In-memory storage for posts
let posts = [];
let nextId = 1;

// Home page - Display all posts
router.get('/', (req, res) => {
    res.render('home', { 
        posts: posts,
        title: 'My Blog'
    });
});

// Create post form
router.get('/create', (req, res) => {
    res.render('create', { 
        title: 'Create New Post'
    });
});

// Create post submission
router.post('/create', (req, res) => {
    const { title, content, author } = req.body;
    
    if (!title || !content) {
        return res.status(400).send('Title and content are required');
    }
    
    const newPost = {
        id: nextId++,
        title: title.trim(),
        content: content.trim(),
        author: author ? author.trim() : 'Anonymous',
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString()
    };
    
    posts.push(newPost);
    res.redirect('/');
});

// Edit post form
router.get('/edit/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    
    if (!post) {
        return res.status(404).send('Post not found');
    }
    
    res.render('edit', { 
        post: post,
        title: 'Edit Post'
    });
});

// Edit post submission
router.post('/edit/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const postIndex = posts.findIndex(p => p.id === postId);
    
    if (postIndex === -1) {
        return res.status(404).send('Post not found');
    }
    
    const { title, content, author } = req.body;
    
    posts[postIndex] = {
        ...posts[postIndex],
        title: title.trim() || posts[postIndex].title,
        content: content.trim() || posts[postIndex].content,
        author: author ? author.trim() : posts[postIndex].author,
        updatedAt: new Date().toLocaleString()
    };
    
    res.redirect('/');
});

// Delete post
router.post('/delete/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    posts = posts.filter(p => p.id !== postId);
    res.redirect('/');
});

module.exports = router;