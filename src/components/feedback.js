import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import '../styles/feedback.css';

const CustomerTestimonials = () => {
  const testimonials = [
    {
      id: 1,
      review: "The Private Party Serum is DOING ITS WORK I was taken aback honestly! My underarm darkness has significantly reduced. It's a humbling experience as I always thought its not that bad 😅🤧",
      author: "SAMEEN SARFARAZ",
      rating: 5
    },
    {
      id: 2,
      review: "Amazing results! I've been using this product for 3 weeks and the difference is incredible. My confidence has returned and I feel so much better about myself. Highly recommend! 💕✨",
      author: "AISHA RAHMAN",
      rating: 5
    },
    {
      id: 3,
      review: "I was skeptical at first but this serum really works! The texture is perfect, not sticky at all, and it absorbs quickly. Seeing visible results after just 2 weeks of consistent use! 🌟",
      author: "FATIMA AHMED",
      rating: 5
    },
    {
      id: 4,
      review: "Best purchase I've made this year! The serum is gentle on my sensitive skin and the results speak for themselves. My friends keep asking what I'm using. Thank you! 🙌💖",
      author: "MARIA KHAN",
      rating: 5
    },
    {
      id: 5,
      review: "I've tried many products before but nothing worked like this serum. The natural ingredients make me feel safe using it daily. Results are visible and long-lasting! 🌸⭐",
      author: "ZARA MALIK",
      rating: 5
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      
      setTimeout(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        setIsAnimating(false);
      }, 100);
    }, 5000); // 20 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span 
        key={index} 
        className={index < rating ? 'star-filled' : 'star-empty'}
      >
        ⭐
      </span>
    ));
  };

  const current = testimonials[currentTestimonial];

  return (
    <div className="testimonials-container">
      <div className="testimonials-wrapper">
        {/* Header */}
        <div className="testimonials-header">
          <div className="header-content">
            <h2 className="testimonials-title">
              What Customers Are Saying
            </h2>
            <div className="message-icon">
              <MessageCircle size={28} />
            </div>
          </div>
        </div>

        {/* Testimonial Card */}
        <div className="testimonial-card-wrapper">
          <div className={`testimonial-card ${isAnimating ? 'animating' : ''}`}>
            {/* Stars */}
            <div className="stars-container">
              <div className="stars">
                {renderStars(current.rating)}
              </div>
            </div>

            {/* Review Text */}
            <div className="review-container">
              <p className="review-text">
                "{current.review}"
              </p>
            </div>

            {/* Author */}
            <div className="author-container">
              <p className="author-name">
                – {current.author}
              </p>
            </div>

            {/* Decorative Elements */}
            <div className="quote-left">"</div>
            <div className="quote-right">"</div>
          </div>

          {/* Progress Indicator */}
          <div className="progress-indicators">
            {testimonials.map((_, index) => (
              <div
                key={index}
                className={`progress-dot ${index === currentTestimonial ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>

        {/* Timer Progress Bar */}
        <div className="timer-container">
          <div className="timer-track">
            <div className="timer-progress" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerTestimonials;