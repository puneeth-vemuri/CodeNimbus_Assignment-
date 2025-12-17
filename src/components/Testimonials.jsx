import React from 'react';
import './Testimonials.css';
import slide2 from '../assets/images/slide2.png'; // Reusing as background

const Testimonials = () => {
    return (
        <section
            className="testimonials section"
            style={{ backgroundImage: `url(${slide2})` }}
        >
            <div className="overlay"></div>
            <div className="container text-center content-wrapper">
                <blockquote className="quote fade-in-up">
                    "Love is the flower you've got to let grow."
                </blockquote>
                <cite className="author fade-in-up delay-1">- John Lennon</cite>
            </div>
        </section>
    );
};

export default Testimonials;
