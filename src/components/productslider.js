import React, { useState } from 'react';
import '../styles/productslider.css';
import perfume from '../images/hairperfume.jpg';// Assuming you have a perfume image in your assets

const ProductSlider = () => {
  const dummyProducts = [
    { id: 1, name: "Hair Perfume", image: perfume },
    { id: 2, name: "Boho Summer Dress", image: "https://via.placeholder.com/300x400?text=Dress+2" },
    { id: 3, name: "Vintage Polka Dress", image: "https://via.placeholder.com/300x400?text=Dress+3" },
    { id: 4, name: "Chic Black Dress", image: "https://via.placeholder.com/300x400?text=Dress+4" },
    { id: 5, name: "Elegant Evening Gown", image: "https://via.placeholder.com/300x400?text=Dress+5" },
    { id: 6, name: "Casual Shirt Dress", image: "https://via.placeholder.com/300x400?text=Dress+6" },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const visibleCards = 3;

  const maxSlide = Math.max(0, dummyProducts.length - visibleCards);

  const handlePrev = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
  };

  const transformValue = `translateX(-${(100 / visibleCards) * currentSlide}%)`;

  return (
    <section className="slider-container">
      <div className="slider-wrapper">
        <h2 className="slider-title">Featured Dresses</h2>
        <div className="slider-content">
          <button className="nav-button left" onClick={handlePrev}>&#8249;</button>

          <div className="products-container">
            <div className="products-track" style={{ transform: transformValue }}>
              {dummyProducts.map((product) => (
                <div className="product-card" key={product.id}>
                  <div className="product-image-container">
                    <img src={product.image} alt={product.name} className="product-image" />
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="nav-button right" onClick={handleNext}>&#8250;</button>
        </div>
      </div>
    </section>
  );
};

export default ProductSlider;
