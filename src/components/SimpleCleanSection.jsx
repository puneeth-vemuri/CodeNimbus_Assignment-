import React, { useEffect, useState } from 'react';
import './SimpleCleanSection.css';
import deviceCenter from '../assets/images/device-manual-center.png';
import deviceRight from '../assets/images/device-manual-right.png';
import deviceLeft from '../assets/images/device-manual-left.png';
import plantIntersection from '../assets/images/plant-intersection.png';

const SimpleCleanSection = () => {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        // Trigger animation after mount (or use IntersectionObserver if preferred, but user just said "animation")
        // Using IntersectionObserver is better practice for scroll-based animation
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setAnimate(true);
            }
        }, { threshold: 0.3 });

        const section = document.querySelector('.simple-clean-section');
        if (section) observer.observe(section);

        return () => {
            if (section) observer.unobserve(section);
        };
    }, []);

    return (
        <section className={`simple-clean-section ${animate ? 'animate' : ''}`}>
            <div className="sc-header">
                <h2 className="sc-title">SIMPLE AND CLEAN SOLUTIONS</h2>
                <div className="sc-separator">
                    <span className="sc-line"></span>
                    <span className="sc-dot"></span>
                    <span className="sc-line"></span>
                </div>
                <p className="sc-subtitle">
                    Lorem ipsum dolor sit amet, consectetuer gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auci elit consequat ipsutis sem niuis sed odio sit amet nibh
                </p>
            </div>

            <div className="sc-images-container">
                {/* Intersection Plants */}
                <img src={plantIntersection} alt="Plant Left" className="sc-plant sc-plant-left" />
                <img src={plantIntersection} alt="Plant Right" className="sc-plant sc-plant-right" />

                <img src={deviceCenter} alt="Center Device" className="sc-device sc-device-center" />
                <img src={deviceLeft} alt="Left Device" className="sc-device sc-device-left" />
                <img src={deviceRight} alt="Right Device" className="sc-device sc-device-right" />
            </div>
        </section>
    );
};

export default SimpleCleanSection;
