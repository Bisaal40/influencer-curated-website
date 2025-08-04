import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import '../styles/featuredcollection.css'; 
import hunaina from '../images/hunaina.png';
import warisha from '../images/warisha.png';
import merium from '../images/merium.png';
import kainat from '../images/kainat.png';

const FeaturedCollections = () => {
 const creators = [
  {
    id: 1,
    name: "Hunaina Rasool's Collection",
    sub: 'Relaxed styles for your days off',
    img: hunaina,
  },
  {
    id: 2,
    name: "Merium Pervaiz's Collection",
    sub: 'Elevate your office attire',
    img: merium,
  },
  {
    id: 3,
    name: "Warisha Javed Khan's Collection",
    sub: 'Must-have pieces for the season',
    img: warisha,
  },
  {
    id: 4,
    name: "Kainat Faisal's Collection",
    sub: 'Stunning looks for special occasions',
    img: kainat,
  },
];


  return (
    <section className="section">
      <h2>Featured Collections</h2>
      <div className="card-grid">
        {creators.map((creator) => (
          <Link
            to={`/creator/${creator.id}`}
            key={creator.id}
            style={{ textDecoration: 'none' }}
          >
            <motion.div
              className="card"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              style={{
                backgroundImage: `url(${creator.img})`, // Replace with creator.img if you want to use dynamic images
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '400px',
                borderRadius: '1rem',
                color: 'white',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <h3>{creator.name}</h3>
<p>{creator.sub}</p>
<span className="shop-link">SHOP COLLECTION</span>

            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCollections;
