import React from 'react';
import { FaTwitter, FaFacebookF, FaPinterestP, FaInstagram, FaPaperPlane } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-quote-section">
                <h3>Less is definitely more.</h3>
            </div>

            <div className="container footer-content">
                <div className="footer-col">
                    <h4>ABOUT US</h4>
                    <p className="footer-about-text">Lorem ipsum dolor sit amet, nam ut vero scribentur, mel veritus omnesque ei. Mutat labores mea ex, mei cu option indoctum, sumo errem partiendo ex cum.</p>

                    <div className="subscribe-section">
                        <h4>SUBSCRIBE TO OUR NEWSLETTER</h4>
                        <form className="subscribe-form" onSubmit={(e) => { e.preventDefault(); alert('Subscription feature not connected.'); }}>
                            <input type="email" placeholder="Enter Your Email*" required />
                            <button type="submit"><FaPaperPlane /></button>
                        </form>
                    </div>
                </div>

                <div className="footer-col">
                    <h4>LATEST TWEETS</h4>
                    <div className="latest-tweets">
                        <p>Couldn't connect with Twitter</p>
                    </div>
                </div>

                <div className="footer-col">
                    <h4>INSTAGRAM</h4>
                    <div className="instagram-feed">
                        {/* Placeholder for Instagram feed to match reference layout */}
                        <p className="insta-placeholder">No images available</p>
                        {/* Or keep the map if we want to show boxes */}
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="insta-item">
                                <img src={`https://via.placeholder.com/150/333333/808080?text=`} alt="" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container footer-bottom-content">
                    <div className="footer-logo-bottom">
                        <span className="brand-fleur">fleur</span>
                    </div>

                    <div className="footer-menu">
                        <a href="#">HOME</a>
                        <a href="#">ABOUT</a>
                        <a href="#">PORTFOLIO</a>
                        <a href="#">BLOG</a>
                        <a href="#">CONTACT</a>
                    </div>

                    <div className="copyright">
                        <p>&copy; 2017 Qode Interactive, All Rights Reserved</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
