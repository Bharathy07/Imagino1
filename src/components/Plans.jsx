import './Plans.css';

const Plans = () => {
  return (
    <div className="plans-section">
      <h2>Buy Plans and Subscriptions</h2>
      <p className="plans-description">Unlock premium features and exclusive content with our subscription plans.</p>
      
      <div className="plans-container">
        <div className="plan-card">
          <h3>Basic Plan</h3>
          <p>Access to a limited set of features</p>
          <div className="price">$9.99/month</div>
          <button className="subscribe-btn">Subscribe</button>
        </div>

        <div className="plan-card featured">
          <h3>Pro Plan</h3>
          <p>Full access to all features and exclusive content</p>
          <div className="price">$19.99/month</div>
          <button className="subscribe-btn">Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default Plans; 