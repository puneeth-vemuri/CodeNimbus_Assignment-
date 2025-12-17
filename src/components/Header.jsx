import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaShoppingBag, FaBars } from 'react-icons/fa';
import logo from '../assets/images/logo.png';
import './Header.css';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-content">
                <div className="logo">
                    <Link to="/">
                        <img src={logo} alt="Fleur Logo" />
                    </Link>
                </div>

                <nav className="main-nav">
                    <ul>
                        <li><Link to="/">HOME</Link></li>
                        <li><Link to="/pages">PAGES</Link></li>
                        <li><Link to="/portfolio">PORTFOLIO</Link></li>
                        <li><Link to="/blog">BLOG</Link></li>
                        <li><Link to="/shop">SHOP</Link></li>
                        <li><Link to="/elements">ELEMENTS</Link></li>
                    </ul>
                </nav>

                <div className="header-icons">
                    <button aria-label="Search"><FaSearch /></button>
                    <button aria-label="Cart"><FaShoppingBag /></button>
                    <button aria-label="Menu"><FaBars /></button>
                </div>
            </div>
        </header>
    );
};

export default Header;
