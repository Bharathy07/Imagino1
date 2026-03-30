import './Hero.css';

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Your Photography Journey Begins Here</h1>
        <p>Discover the beauty through our lens.</p>
        <p className="subtitle">Capture moments, tell stories, and create memories that last a lifetime.</p>
        <button className="explore-btn">Explore Now</button>
      </div>
      <div className="hero-image">
        <img 
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1440&q=80" 
          alt="Beautiful landscape at sunset" 
        />
      </div>
    </div>
  );
};

export default Hero; 