import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Homepage.css'; 
import serum from '../images/serum.jpg';
import toner from '../images/toner.jpg';
import hairperfume from '../images/hairperfume.jpg';
import balm from "../images/balm.jpg"
import shoes from "../images/shoes.jpg"
import collection1 from '../images/featuredcollection1.jpg';
import collection2 from '../images/featuredcollection2.jpg';
import collection3 from '../images/featuredcollection3.jpg';
//import collection4 from '../images/featuredcollection4.jpg';
import hunaina from '../images/hunaina.png';

import warisha from '../images/warisha.png';
import kainat from '../images/kainat.png';
import hero from "../images/hero.jpg"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { FaShoppingCart, FaBars, FaStar, FaHeart, FaInstagram, FaTwitter, FaFacebook } from 'react-icons/fa';

const HomePage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for logged in user
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const goToDashboard = () => {
    // Check if user is logged in and is an influencer
    if (!user) {
      alert('You need to log in as an Influencer first.');
      navigate('/login');
      return;
    }
    
    if (user.type !== 'Influencer') {
      alert('Only Influencers can access the dashboard. Please sign up as an Influencer.');
      navigate('/signup');
      return;
    }
    
    navigate('/dashboard');
  };

  const goToCart = () => {
    navigate('/cart');
  };

  const goToCollections = () => {
    navigate('/collections');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('influencer'); // Clean up any old influencer data
    setUser(null);
    navigate('/');
  };

  // Sample data for featured collections
  const featuredCollections = [
    {
      id: 1,
      title: "Summer Vibes",
      influencer: "Sarah Style",
      image: collection1,
      price: "PKR 89"
    },
    {
      id: 2,
      title: "Urban Chic",
      influencer: "Alex Fashion",
      image: collection2,
      price: "PKR 124"
    },
    {
      id: 3,
      title: "Boho Dreams",
      influencer: "Luna Lifestyle",
      image: collection3,
      price: "PKR 67"
    },
  
  ];

  // Sample products
  const trendingProducts = [
    {
      id: 1,
      name: "Hair Perfue",
      price: " PKR 1000",
      image: hairperfume,
      rating: 4.8
    },
    {
      id: 2,
      name: " Bali Skin's Tea toner",
      price: "PKR 1550",
      image:  toner,
      rating: 4.9
    },
    {
      id: 3,
      name: "Organic Traveller Niacinamide",
      price: "PKR 1750",
      image: serum,
      rating: 4.5
    },
    {
      id: 4,
      name: "Oraganic Traveller's lip Balm",
      price: "PKR 1000",
      image:  balm,
      rating: 4.7
    },
     {
      id: 5,
      name: "shoes",
      price: "PKR 3000",
      image:  shoes,
      rating: 4.7
    }
  ];

  // Testimonials
  const testimonials = [
    {
      id: 1,
      name: "Hunaina",
      comment: "Amazing quality and style! I love following my favorite influencers' recommendations.",
      rating: 5,
      avatar: hunaina
    },
    {
      id: 2,
      name: "Kainat",
      comment: "Great platform to discover new trends and styles. Highly recommend!",
      rating: 5,
      avatar: kainat
    },
    {
      id: 3,
      name: "Warisha",
      comment: "The curated collections make shopping so much easier. Love it!",
      rating: 5,
      avatar: warisha
    }
  ];

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          Influencer<span style={{ color: ' #ff1773' }}>Curated</span>
        </div>

        <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <Link to="/">Home</Link>
          <Link to="/collections">Collections</Link>
          <Link to="/about">About</Link>
          {/* Only show dashboard button for influencers */}
          {user && user.type === 'Influencer' && (
           <Link to="/dashboard"> Creator Dashboard</Link>
          )}
        </div>

        <div className="auth-buttons">
          {user ? (
            <>
              <span className="user-greeting">Hi, {user.name}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="auth-link">Login</Link>
              <span className="separator">|</span>
              <Link to="/signup" className="auth-link">Signup</Link>
            </>
          )}
          {/* Only show cart for customers */}
          {(!user || user.type === 'Customer') && (
            <FaShoppingCart className="cart-icon" onClick={goToCart} style={{ cursor: 'pointer' }} />
          )}
          <FaBars className="mobile-menu-icon" onClick={toggleMenu} />
        </div>
      </nav>

    {/* Hero Section */}
<section className="hero">
  <img src={hero} alt="Featured Collection" className="hero-background-image" />
  <div className="hero-overlay"></div>
  <div className="hero-content">
    <h1>Discover Curated Looks</h1>
    <p>Shop the latest trends from your favorite influencers and discover your unique style</p>
    <div className="hero-buttons">
      <button className="cta-primary" onClick={goToCollections}>
        Explore Collections
      </button>
      <button className="cta-secondary" onClick={goToDashboard}>
        Become an Influencer
      </button>
    </div>
  </div>
</section>

      {/* Featured Collections */}
      <section className="featured-collections">
        <div className="container">
          <h2>Featured Collections</h2>
          <p className="section-subtitle">Handpicked by top influencers just for you</p>
          <div className="collections-grid">
            {featuredCollections.map(collection => (
              <div key={collection.id} className="collection-card">
                <div className="collection-image" >
                  <img src={collection.image} alt={collection.title}/>
                  <div className="collection-overlay">
                    <FaHeart className="heart-icon" />
                  </div>
                </div>
                <div className="collection-info">
                  <h3>{collection.title}</h3>
                  <p className="influencer-name">by {collection.influencer}</p>
                  <span className="price">{collection.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="trending-products">
      <div className="container">
        <h2>Trending Now</h2>
        <p className="section-subtitle">Most loved items this week</p>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={3}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="products-grid"
        >
          {trendingProducts.map(product => (
            <SwiperSlide key={product.id}>
              <div className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <div className="product-overlay">
                    <button className="quick-view-btn">Quick View</button>
                  </div>
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={i < Math.floor(product.rating) ? 'star-filled' : 'star-empty'}
                        />
                      ))}
                    </div>
                    <span className="rating-text">({product.rating})</span>
                  </div>
                  <span className="price">{product.price}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>

      {/* About Section */}
      <section className="about-section">
          <h2>Why Choose InfluencerCurated?</h2>
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <p>We connect you with the most stylish influencers and their carefully curated collections. Every item is handpicked to ensure you get the best quality and trending styles.</p>
              <div className="features">
                <div className="feature">
                  <h4> Curated by Experts</h4>
                  <p>Every collection is personally selected by top fashion influencers</p>
                </div>
                <div className="feature">
                  <h4> Fast Shipping</h4>
                  <p>Get your favorite items delivered in 2-3 business days</p>
                </div>
                <div className="feature">
                  <h4> Quality Guaranteed</h4>
                  <p>All products are thoroughly vetted for quality and authenticity</p>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img src={collection1} alt="Featured Collection" />
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-header">
                  <img src={testimonial.avatar} alt={testimonial.name} className="avatar" />
                  <div className="customer-info">
                    <h4>{testimonial.name}</h4>
                    <div className="rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FaStar key={i} className="star-filled" />
                      ))}
                    </div>
                  </div>
                </div>
                <p>"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    
    
      

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>InfluencerCurated</h3>
              <p>Discover the latest trends from your favorite influencers and elevate your style game.</p>
              <div className="social-links">
                <FaInstagram />
                <FaTwitter />
                <FaFacebook />
              </div>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/collections">Collections</Link></li>
                <li><Link to="/influencers">Influencers</Link></li>
                <li><Link to="/about">About Us</Link></li>

              </ul>
            </div>
            <div className="footer-section">
              <h4>Customer Care</h4>
              <ul>
                <li><Link to="/help">Help Center</Link></li>
                <li><Link to="/returns">Returns</Link></li>
                <li><Link to="/shipping">Shipping Info</Link></li>
                <li><Link to="/size-guide">Size Guide</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>For Creators</h4>
              <ul>
                <li><Link to="/join">Become an Influencer</Link></li>
                <li><Link to="/resources">Resources</Link></li>
                <li><Link to="/partnership">Partnership</Link></li>
                {user && user.type === 'Influencer' && (
                  <li><button onClick={goToDashboard} className="footer-dashboard-btn">Creator Dashboard</button></li>
                )}
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 InfluencerCurated. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;