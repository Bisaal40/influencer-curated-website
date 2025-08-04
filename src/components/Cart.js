import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaShoppingBag } from 'react-icons/fa';
import '../styles/cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      if (userData.type === 'Customer') {
        loadCartItems(userData);
      }
    }

    // Listen for cart updates from other components
    const handleCartUpdate = () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        if (userData.type === 'Customer') {
          loadCartItems(userData);
        }
      }
    };

    window.addEventListener('cartUpdated', handleCartUpdate);
    
    // Cleanup event listener
    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdate);
    };
  }, []);

  const loadCartItems = (userData) => {
    if (userData && userData.type === 'Customer') {
      const cartKey = `cart_${userData._id}`;
      const savedCart = localStorage.getItem(cartKey);
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      } else {
        setCartItems([]);
      }
    }
  };

  // Save cart to localStorage whenever cartItems change
  useEffect(() => {
    if (user && user.type === 'Customer') {
      const cartKey = `cart_${user._id}`;
      localStorage.setItem(cartKey, JSON.stringify(cartItems));
      // Dispatch event to notify other components
      window.dispatchEvent(new CustomEvent('cartUpdated'));
    }
  }, [cartItems, user]);

  const handleCartToggle = () => {
    // FIXED: Strict authentication check before allowing cart access
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      alert('Please login as a customer to access cart');
      navigate('/login');
      return;
    }

    const userData = JSON.parse(storedUser);
    if (userData.type !== 'Customer') {
      alert('Only customers can access the cart');
      return;
    }

    setIsOpen(!isOpen);
  };

  const addToCart = (post) => {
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

    const existingItem = cartItems.find(item => item.id === post._id);
    
    if (existingItem) {
      updateQuantity(post._id, existingItem.quantity + 1);
    } else {
      const newItem = {
        id: post._id,
        name: post.caption,
        price: parseFloat(post.price),
        quantity: 1,
        image: post.imageUrl,
        influencer: post.influencerName || 'Unknown Influencer'
      };
      setCartItems(prev => [...prev, newItem]);
    }
    
    alert(`Added "${post.caption}" to cart!`);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = () => {
    if (!user || user.type !== 'Customer') {
      alert('Please login as a customer to checkout');
      navigate('/login');
      return;
    }
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert('Checkout functionality would be implemented here!');
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Make addToCart function available globally for other components
  window.addToCart = addToCart;

  // FIXED: Only show cart badge when user is a customer and logged in
  const shouldShowCartBadge = user && user.type === 'Customer';

  return (
    <div className="cart-container">
      {/* Cart Toggle Button - Only show for customers */}
      {shouldShowCartBadge && (
        <button 
          className="cart-toggle" 
          onClick={handleCartToggle}
        >
          <FaShoppingBag />
          {getTotalItems() > 0 && (
            <span className="cart-badge">{getTotalItems()}</span>
          )}
        </button>
      )}

      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button 
            className="close-cart" 
            onClick={() => setIsOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="cart-content">
          {!user || user.type !== 'Customer' ? (
            <div className="empty-cart">
              <FaShoppingBag className="empty-icon" />
              <p>Please login as a customer to access cart</p>
              <button 
                className="continue-shopping"
                onClick={() => {
                  setIsOpen(false);
                  navigate('/login');
                }}
              >
                Login
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="empty-cart">
              <FaShoppingBag className="empty-icon" />
              <p>Your cart is empty</p>
              <button 
                className="continue-shopping"
                onClick={() => setIsOpen(false)}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p className="influencer">by {item.influencer}</p>
                      <div className="item-controls">
                        <div className="quantity-controls">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <FaMinus />
                          </button>
                          <span>{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <FaPlus />
                          </button>
                        </div>
                        <button 
                          className="remove-item"
                          onClick={() => removeItem(item.id)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                      <div className="item-price">
                        Pkr {(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <div className="total-row">
                    <span>Subtotal:</span>
                    <span>Pkr {getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="total-row">
                    <span>Shipping:</span>
                    <span>FREE</span>
                  </div>
                  <div className="total-row total-final">
                    <span>Total:</span>
                    <span>Pkr {getTotalPrice().toFixed(2)}</span>
                  </div>
                </div>

                <div className="cart-actions">
                  <button 
                    className="clear-cart-btn"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </button>
                  <button 
                    className="checkout-btn"
                    onClick={handleCheckout}
                  >
                    Checkout ({getTotalItems()} items)
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Overlay */}
      {isOpen && <div className="cart-overlay" onClick={() => setIsOpen(false)} />}
    </div>
  );
};

export default Cart;