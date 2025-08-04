import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaSearch, FaFilter, FaChevronDown, FaHeart, FaEye, FaArrowLeft, FaShoppingCart } from 'react-icons/fa';
import '../styles/Collection.css';

const Collections = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState('newest');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [cartUpdateTrigger, setCartUpdateTrigger] = useState(0);
  const [selectedPost, setSelectedPost] = useState(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllPosts();
    loadLikedPosts();
  }, []);

  useEffect(() => {
    filterAndSortPosts();
  }, [posts, searchTerm, selectedSort, priceRange]);

  const fetchAllPosts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/posts');
      setPosts(response.data || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const loadLikedPosts = () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      const likedKey = `liked_${userData._id}`;
      const savedLikes = localStorage.getItem(likedKey);
      if (savedLikes) {
        setLikedPosts(new Set(JSON.parse(savedLikes)));
      }
    }
  };

  const saveLikedPosts = (likes) => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      const likedKey = `liked_${userData._id}`;
      localStorage.setItem(likedKey, JSON.stringify([...likes]));
    }
  };

  const handleLike = async (postId) => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      alert('Please login to like posts');
      navigate('/login');
      return;
    }

    const userData = JSON.parse(storedUser);
    if (userData.type !== 'Customer') {
      alert('Only customers can like posts');
      return;
    }

    const isCurrentlyLiked = likedPosts.has(postId);
    const newLikedPosts = new Set(likedPosts);

    // Toggle like status
    if (isCurrentlyLiked) {
      newLikedPosts.delete(postId);
    } else {
      newLikedPosts.add(postId);
    }

    // Update local state first for immediate UI feedback
    setLikedPosts(newLikedPosts);
    saveLikedPosts(newLikedPosts);

    // Update the post's like count in the local state
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post._id === postId 
          ? { ...post, likes: isCurrentlyLiked ? Math.max((post.likes || 0) - 1, 0) : (post.likes || 0) + 1 }
          : post
      )
    );

    // Update likes on the server
    try {
      await axios.post(`http://localhost:5000/api/posts/${postId}/like`, {
        action: isCurrentlyLiked ? 'unlike' : 'like'
      });
    } catch (error) {
      console.error('Error updating like on server:', error);
      // Revert the like state if server update fails
      if (isCurrentlyLiked) {
        newLikedPosts.add(postId);
      } else {
        newLikedPosts.delete(postId);
      }
      setLikedPosts(newLikedPosts);
      saveLikedPosts(newLikedPosts);
      
      // Revert the posts state as well
      setPosts(prevPosts => 
        prevPosts.map(post => 
          post._id === postId 
            ? { ...post, likes: isCurrentlyLiked ? (post.likes || 0) + 1 : Math.max((post.likes || 0) - 1, 0) }
            : post
        )
      );
    }
  };

  const handleView = (post) => {
    setSelectedPost(post);
    setViewModalOpen(true);
  };

  const closeViewModal = () => {
    setViewModalOpen(false);
    setSelectedPost(null);
  };

  const filterAndSortPosts = () => {
    let filtered = [...posts];

    if (searchTerm) {
      filtered = filtered.filter(post => 
        post.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (post.influencerName && post.influencerName.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (priceRange.min !== '' || priceRange.max !== '') {
      filtered = filtered.filter(post => {
        const price = parseFloat(post.price);
        const min = priceRange.min === '' ? 0 : parseFloat(priceRange.min);
        const max = priceRange.max === '' ? Infinity : parseFloat(priceRange.max);
        return price >= min && price <= max;
      });
    }

    filtered.sort((a, b) => {
      switch (selectedSort) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'price-low':
          return parseFloat(a.price) - parseFloat(b.price);
        case 'price-high':
          return parseFloat(b.price) - parseFloat(a.price);
        case 'popular':
          return (b.likes || 0) - (a.likes || 0);
        default:
          return 0;
      }
    });

    setFilteredPosts(filtered);
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleAddToCart = (post) => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      alert('Please login as a customer to add items to cart');
      navigate('/login');
      return;
    }

    const userData = JSON.parse(storedUser);
    if (userData.type !== 'Customer') {
      alert('Only customers can add items to cart');
      return;
    }

    // Add to cart in localStorage
    const cartKey = `cart_${userData._id}`;
    const existingCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
    
    const existingItem = existingCart.find(item => item.id === post._id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      const newItem = {
        id: post._id,
        name: post.caption,
        price: parseFloat(post.price),
        quantity: 1,
        image: post.imageUrl,
        influencer: post.influencerName || 'Unknown Influencer'
      };
      existingCart.push(newItem);
    }
    
    localStorage.setItem(cartKey, JSON.stringify(existingCart));
    
    // Trigger cart update by dispatching a custom event
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    
    // Trigger re-render of cart component if it exists
    setCartUpdateTrigger(prev => prev + 1);
    
    alert(`Added "${post.caption}" to cart!`);
  };

  const handleSortChange = (sortOption) => {
    setSelectedSort(sortOption);
    setSortOpen(false);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setPriceRange({ min: '', max: '' });
    setSelectedSort('newest');
  };

  if (loading) {
    return (
      <div className="collections-container">
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div className="loading-spinner"></div>
          <p>Loading collections...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="collections-container">
      {/* Header with Back Button */}
      <div className="collections-header">
         <Link to="/" className="back-link">← Back to Home</Link>
        <h1>Influencer Collections</h1>
        <p>Discover unique styles curated by your favorite influencers</p>
      </div>

      {/* Controls */}
      <div className="collections-controls">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search collections or influencers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button
          className="filter-toggle"
          onClick={() => setFilterOpen(!filterOpen)}
        >
          <FaFilter /> Filters
        </button>

        <div className="sort-dropdown">
          <button
            className="sort-button"
            onClick={() => setSortOpen(!sortOpen)}
          >
            Sort by: {selectedSort.replace('-', ' ')} <FaChevronDown />
          </button>
          {sortOpen && (
            <div className="sort-dropdown-content active">
              <div className="sort-option" onClick={() => handleSortChange('newest')}>
                Newest First
              </div>
              <div className="sort-option" onClick={() => handleSortChange('oldest')}>
                Oldest First
              </div>
              <div className="sort-option" onClick={() => handleSortChange('price-low')}>
                Price: Low to High
              </div>
              <div className="sort-option" onClick={() => handleSortChange('price-high')}>
                Price: High to Low
              </div>
              <div className="sort-option" onClick={() => handleSortChange('popular')}>
                Most Popular
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filter Panel */}
      {filterOpen && (
        <div className="filter-panel active">
          <div className="filter-section">
            <h3>Price Range</h3>
            <div className="price-range">
              <input
                type="number"
                className="price-input"
                placeholder="Min"
                value={priceRange.min}
                onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
              />
              <span className="price-separator">-</span>
              <input
                type="number"
                className="price-input"
                placeholder="Max"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
              />
            </div>
          </div>
          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear All Filters
          </button>
        </div>
      )}

      {/* Collections Grid */}
      {filteredPosts.length === 0 ? (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>No Collections Found</h3>
          <p>Try adjusting your filters or search terms</p>
          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="collections-grid">
          {filteredPosts.map(post => (
            <div key={post._id} className="collection-card">
              <div className="collection-image">
                <img src={post.imageUrl} alt={post.caption} />
                <div className="collection-overlay">
                  <button 
                    className="action-btn view-btn"
                    onClick={() => handleView(post)}
                  >
                    <FaEye /> View
                  </button>
                  <button 
                    className={`action-btn like-btn ${likedPosts.has(post._id) ? 'liked' : ''}`}
                    onClick={() => handleLike(post._id)}
                  >
                    <FaHeart /> {likedPosts.has(post._id) ? 'Liked' : 'Like'}
                  </button>
                </div>
              </div>

              <div className="collection-info">
                <div className="collection-title">{post.caption}</div>
                <div className="collection-description">
                  By {post.influencerName || 'Unknown Influencer'}
                </div>
                
                <div className="collection-stats">
                  <div className="stat-item">
                    <FaHeart className={likedPosts.has(post._id) ? 'liked' : ''} /> 
                    {post.likes || 0} likes
                  </div>
                  <div className="stat-item">
                    <span className="price">Pkr {post.price}</span>
                  </div>
                </div>

                <div className="collection-actions">
                  <button 
                    className="action-btn view-btn"
                    onClick={() => handleView(post)}
                  >
                    <FaEye /> View Details
                  </button>
                  <button 
                    className={`action-btn like-btn ${likedPosts.has(post._id) ? 'liked' : ''}`}
                    onClick={() => handleLike(post._id)}
                  >
                    <FaHeart /> {likedPosts.has(post._id) ? 'Unlike' : 'Like'}
                  </button>
                  <button 
                    className="action-btn cart-btn"
                    onClick={() => handleAddToCart(post)}
                  >
                    <FaShoppingCart /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View Modal */}
      {viewModalOpen && selectedPost && (
        <div className="view-modal-overlay" onClick={closeViewModal}>
          <div className="view-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeViewModal}>×</button>
            <div className="modal-content">
              <div className="modal-image">
                <img src={selectedPost.imageUrl} alt={selectedPost.caption} />
              </div>
              <div className="modal-details">
                <h2>{selectedPost.caption}</h2>
                <p className="modal-influencer">By {selectedPost.influencerName || 'Unknown Influencer'}</p>
                <div className="modal-stats">
                  <div className="stat-item">
                    <FaHeart className={likedPosts.has(selectedPost._id) ? 'liked' : ''} /> 
                    {selectedPost.likes || 0} likes
                  </div>
                  <div className="stat-item">
                    <span className="modal-price">${selectedPost.price}</span>
                  </div>
                </div>
                <div className="modal-actions">
                  <button 
                    className={`action-btn like-btn ${likedPosts.has(selectedPost._id) ? 'liked' : ''}`}
                    onClick={() => handleLike(selectedPost._id)}
                  >
                    <FaHeart /> {likedPosts.has(selectedPost._id) ? 'Unlike' : 'Like'}
                  </button>
                  <button 
                    className="action-btn cart-btn"
                    onClick={() => {
                      handleAddToCart(selectedPost);
                      closeViewModal();
                    }}
                  >
                    <FaShoppingCart /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collections;


