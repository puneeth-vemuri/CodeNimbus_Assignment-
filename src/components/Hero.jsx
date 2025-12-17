import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import slide1 from '../assets/images/slide1.png';
import slide2 from '../assets/images/slide2.png';
import './Hero.css';

const slides = [
    {
        id: 1,
        image: slide1,
        subtitle: "WE CREATE",
        title: "Celebrations",
        buttonText: "Read More"
    },
    {
        id: 2,
        image: slide2,
        subtitle: "TASTEFUL & ELEGANT",
        title: "Weddings",
        buttonText: "Read More"
    }
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, [currentSlide]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    return (
        <section className="hero">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                >
                    <div className="hero-content container">
                        <h3 className="hero-subtitle fade-in-up">{slide.subtitle}</h3>
                        <h1 className="hero-title fade-in-up delay-1">{slide.title}</h1>
                        <button className="hero-btn fade-in-up delay-2">{slide.buttonText}</button>
                    </div>
                </div>
            ))}

            <button className="slider-arrow left" onClick={prevSlide}><FaChevronLeft /></button>
            <button className="slider-arrow right" onClick={nextSlide}><FaChevronRight /></button>
        </section>
    );
};

export default Hero;
