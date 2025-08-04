const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/user'); // Add this import
const multer = require('multer');
const path = require('path');

// Set storage engine and filename
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, 'uploads/'); // folder to save uploaded images (make sure it exists)
  },
  filename: function(req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // unique file name
  }
});

const upload = multer({ storage });

// Get ALL posts (for collections page)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('influencerId', 'name') // Populate influencer name
      .sort({ createdAt: -1 }); // Sort by newest first
    
    // Add influencerName field to each post
    const postsWithInfluencerName = posts.map(post => ({
      ...post.toObject(),
      influencerName: post.influencerId ? post.influencerId.name : 'Unknown Influencer'
    }));
    
    res.json(postsWithInfluencerName);
  } catch (err) {
    console.error('Error fetching all posts:', err);
    res.status(500).json({ message: 'Server error while fetching posts' });
  }
});

// Get posts by influencer
router.get('/:influencerId', async (req, res) => {
  try {
    const posts = await Post.find({ influencerId: req.params.influencerId });
    res.json(posts);
  } catch (err) {
    console.error('Error fetching posts:', err);
    res.status(500).json({ message: 'Server error while fetching posts' });
  }
});

// Add new post
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { influencerId, caption, price } = req.body;

    if (!influencerId || !caption || !price || !req.file) {
      return res.status(400).json({ message: 'All fields and image are required' });
    }

    // Construct image URL
    const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;

    const newPost = new Post({
      influencerId,
      caption,
      price,
      imageUrl,
      likes: 0
    });

    await newPost.save();
    res.json({ message: 'Post added', post: newPost });
  } catch (err) {
    console.error('Error adding post:', err);
    res.status(500).json({ message: 'Server error while adding post' });
  }
});

// Like/Unlike post
router.post('/:id/like', async (req, res) => {
  try {
    const { action } = req.body; // 'like' or 'unlike'
    const postId = req.params.id;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (action === 'like') {
      post.likes = (post.likes || 0) + 1;
    } else if (action === 'unlike') {
      post.likes = Math.max((post.likes || 0) - 1, 0);
    } else {
      return res.status(400).json({ message: 'Invalid action. Use "like" or "unlike"' });
    }

    await post.save();
    res.json({ 
      message: `Post ${action}d successfully`, 
      likes: post.likes 
    });
  } catch (err) {
    console.error('Error updating post likes:', err);
    res.status(500).json({ message: 'Server error while updating likes' });
  }
});

// Update post
router.put('/:id', async (req, res) => {
  try {
    const { caption, price } = req.body;
    
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      { caption, price },
      { new: true }
    );

    if (!updatedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json({ message: 'Post updated', post: updatedPost });
  } catch (err) {
    console.error('Error updating post:', err);
    res.status(500).json({ message: 'Server error while updating post' });
  }
});

// Delete post
router.delete('/:id', async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    
    if (!deletedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json({ message: 'Post deleted' });
  } catch (err) {
    console.error('Error deleting post:', err);
    res.status(500).json({ message: 'Server error while deleting post' });
  }
});

module.exports = router;