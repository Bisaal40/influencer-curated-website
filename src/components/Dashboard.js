import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Edit, Trash2, Heart, DollarSign, Calendar, User, X, Save } from 'lucide-react';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [likedPosts, setLikedPosts] = useState(new Set());

  // Get current user from localStorage
  const getCurrentUser = () => {
    try {
      const userString = localStorage.getItem('user');
      if (!userString) return null;

      const user = JSON.parse(userString);
      console.log('Retrieved user from localStorage:', user);
      return user;
    } catch (error) {
      console.error('Error parsing user data:', error);
      return null;
    }
  };

  const currentUser = getCurrentUser();

  // Debug: Log current user
  useEffect(() => {
    console.log('Current user:', currentUser);
    if (currentUser) {
      console.log('User ID:', currentUser.id);
      console.log('User type:', currentUser.type);
    } else {
      console.log('No current user found in localStorage');
    }
  }, [currentUser]);

  // Load liked posts from localStorage
  useEffect(() => {
    const savedLikes = localStorage.getItem('likedPosts');
    if (savedLikes) {
      try {
        setLikedPosts(new Set(JSON.parse(savedLikes)));
      } catch (error) {
        console.error('Error loading liked posts:', error);
      }
    }
  }, []);

  // Save liked posts to localStorage
  const saveLikedPosts = (newLikedPosts) => {
    try {
      localStorage.setItem('likedPosts', JSON.stringify([...newLikedPosts]));
    } catch (error) {
      console.error('Error saving liked posts:', error);
    }
  };

  // Fetch posts for current influencer
  const fetchPosts = useCallback(async () => {
    if (!currentUser?.id) {
      console.log('No current user or user ID found');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      console.log(`Fetching posts for influencer: ${currentUser.id}`);

      const response = await fetch(`http://localhost:5000/api/posts/${currentUser.id}`);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Fetch posts error:', errorData);
        throw new Error(errorData.message || 'Failed to fetch posts');
      }

      const data = await response.json();
      console.log('Fetched posts:', data);
      setPosts(data);
    } catch (error) {
      console.error('Error fetching posts:', error);
      setError('Failed to load posts: ' + error.message);
    } finally {
      setLoading(false);
    }
  }, [currentUser?.id]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Handle like/unlike functionality
  const handleLike = async (postId) => {
    const isLiked = likedPosts.has(postId);
    const action = isLiked ? 'unlike' : 'like';

    try {
      const response = await fetch(`http://localhost:5000/api/posts/${postId}/like`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action }),
      });

      if (!response.ok) {
        throw new Error('Failed to update like');
      }

      const result = await response.json();

      // Update local state
      const newLikedPosts = new Set(likedPosts);
      if (isLiked) {
        newLikedPosts.delete(postId);
      } else {
        newLikedPosts.add(postId);
      }

      setLikedPosts(newLikedPosts);
      saveLikedPosts(newLikedPosts);

      // Update posts array with new like count
      setPosts(prevPosts =>
        prevPosts.map(post =>
          post._id === postId
            ? { ...post, likes: result.likes }
            : post
        )
      );

    } catch (error) {
      console.error('Error updating like:', error);
      setError('Failed to update like');
      setTimeout(() => setError(''), 3000);
    }
  };

  // Create new post
  const handleCreatePost = async (formData) => {
    try {
      console.log('Creating post with formData:', formData);
      // Log FormData contents
      for (let [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      const response = await fetch('http://localhost:5000/api/posts', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Create post error:', errorData);
        throw new Error(errorData.message || 'Failed to create post');
      }

      const result = await response.json();
      console.log('Post created successfully:', result);

      setSuccess('Post created successfully!');
      setShowCreateModal(false);
      fetchPosts(); // Refresh posts
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error creating post:', error);
      setError('Failed to create post: ' + error.message);
      setTimeout(() => setError(''), 3000);
    }
  };

  // Update post
  const handleUpdatePost = async (postId, updateData) => {
    try {
      const response = await fetch(`http://localhost:5000/api/posts/${postId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update post');
      }

      await response.json();
      setSuccess('Post updated successfully!');
      setEditingPost(null);
      fetchPosts(); // Refresh posts
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error updating post:', error);
      setError('Failed to update post: ' + error.message);
      setTimeout(() => setError(''), 3000);
    }
  };

  // Delete post
  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/posts/${postId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete post');
      }

      setSuccess('Post deleted successfully!');

      // Remove from liked posts if it was liked
      const newLikedPosts = new Set(likedPosts);
      newLikedPosts.delete(postId);
      setLikedPosts(newLikedPosts);
      saveLikedPosts(newLikedPosts);

      fetchPosts(); // Refresh posts
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error deleting post:', error);
      setError('Failed to delete post');
      setTimeout(() => setError(''), 3000);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!currentUser) {
    return (
      <div className="dashboard-container">
        <div className="access-denied">
          <h2>Access Denied</h2>
          <p>Please log in to access the dashboard.</p>
        </div>
      </div>
    );
  }

  if (currentUser.type !== 'Influencer') {
    return (
      <div className="dashboard-container">
        <div className="access-denied">
          <h2>Access Denied</h2>
          <p>Only Influencers can access this dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-info">
            <h1>Dashboard</h1>
            <div className="welcome-message">
              <User className="user-icon" />
              <span>Welcome back, {currentUser.name}</span>
            </div>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="create-post-btn"
          >
            <Plus className="btn-icon" />
            <span>Create Post</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {success && (
        <div className="notification success-notification">
          <p>{success}</p>
        </div>
      )}

      {error && (
        <div className="notification error-notification">
          <p>{error}</p>
        </div>
      )}

      {/* Main Content */}
      <div className="dashboard-main">


        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-content">
              <div className="stat-icon total-posts">
                <Edit className="stat-icon-img" />
              </div>
              <div className="stat-info">
                <p className="stat-label">Total Posts</p>
                <p className="stat-value">{posts.length}</p>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-content">
              <div className="stat-icon total-likes">
                <Heart className="stat-icon-img" />
              </div>
              <div className="stat-info">
                <p className="stat-label">Total Likes</p>
                <p className="stat-value">
                  {posts.reduce((sum, post) => sum + (post.likes || 0), 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-content">
              <div className="stat-icon avg-price">
                <DollarSign className="stat-icon-img" />
              </div>
              <div className="stat-info">
                <p className="stat-label">Avg. Price</p>
                <p className="stat-value">
                  PKR {posts.length > 0 ? (posts.reduce((sum, post) => sum + (post.price || 0), 0) / posts.length).toFixed(2) : '0.00'}
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Posts Grid */}
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading posts...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="empty-state">
            <p>You haven't created any posts yet.</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="create-first-post-btn"
            >
              Create Your First Post
            </button>
          </div>
        ) : (
          <div className="posts-grid">
            {posts.map((post) => (
              <div key={post._id} className="post-card">
                {post.imageUrl && (
                  <img
                    src={post.imageUrl}
                    alt="Post"
                    className="post-image"
                    onError={(e) => {
                      console.log('Image failed to load:', post.imageUrl);
                      e.target.style.display = 'none';
                    }}
                  />
                )}
                <div className="post-content">
                  <p className="post-caption">{post.caption}</p>

                  <div className="post-stats">
                    <div className="post-price">

                      <span>PKR {post.price}</span>
                    </div>
                    <div className="post-likes">
                      <button
                        onClick={() => handleLike(post._id)}
                        className={`like-btn ${likedPosts.has(post._id) ? 'liked' : ''}`}
                      >
                        <Heart className="heart-icon" />
                        <span>{post.likes || 0}</span>
                      </button>
                    </div>
                  </div>

                  <div className="post-date">
                    <Calendar className="calendar-icon" />
                    <span>{formatDate(post.createdAt)}</span>
                  </div>

                  <div className="post-actions">
                    <button
                      onClick={() => setEditingPost(post)}
                      className="edit-btn"
                    >
                      <Edit className="btn-icon" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeletePost(post._id)}
                      className="delete-btn"
                    >
                      <Trash2 className="btn-icon" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Post Modal */}
      {(showCreateModal || editingPost) && (
        <PostModal
          post={editingPost}
          currentUser={currentUser}
          onClose={() => {
            setShowCreateModal(false);
            setEditingPost(null);
          }}
          onSubmit={editingPost ? handleUpdatePost : handleCreatePost}
        />
      )}
    </div>
  );
};

// Post Modal Component
const PostModal = ({ post, currentUser, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    caption: post?.caption || '',
    price: post?.price || '',
    image: null
  });

  const handleSubmit = () => {
    console.log('Modal submit - currentUser:', currentUser);
    console.log('Modal submit - formData:', formData);

    if (!formData.caption.trim() || !formData.price) {
      alert('Please fill in all required fields');
      return;
    }

    if (!currentUser?.id) {
      console.error('Current user or user ID is missing:', currentUser);
      alert('User information is missing. Please log in again.');
      return;
    }

    if (post) {
      // For editing, send JSON data
      const updateData = {
        caption: formData.caption,
        price: formData.price
      };
      onSubmit(post._id, updateData);
    } else {
      // For creating, send FormData
      const submitFormData = new FormData();
      submitFormData.append('influencerId', currentUser.id);
      submitFormData.append('caption', formData.caption);
      submitFormData.append('price', formData.price);

      if (formData.image) {
        submitFormData.append('image', formData.image);
      } else {
        alert('Please select an image for your post');
        return;
      }

      console.log('Submitting FormData with influencerId:', currentUser.id);
      onSubmit(submitFormData);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{post ? 'Edit Post' : 'Create New Post'}</h2>
          <button onClick={onClose} className="close-btn">
            <X />
          </button>
        </div>

        <div className="modal-form">
          <div className="form-group">
            <label htmlFor="caption">Caption</label>
            <textarea
              id="caption"
              value={formData.caption}
              onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
              rows="3"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price (PKR)</label>
            <input
              type="number"
              id="price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              step="0.01"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">
              Image {post && '(Upload new image to replace current one)'}
              {!post && <span style={{ color: 'red' }}> *</span>}
            </label>
            <input
              type="file"
              id="image"
              onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
              accept="image/*"
              required={!post}
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              onClick={onClose}
              className="cancel-btn"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="submit-btn"
            >
              <Save className="btn-icon" />
              <span>{post ? 'Update' : 'Create'} Post</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;