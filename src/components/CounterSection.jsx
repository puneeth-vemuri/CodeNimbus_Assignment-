import React, { useState, useEffect, useRef } from 'react';
import { BsStar, BsSend, BsHeart, BsSuitSpade } from 'react-icons/bs';
import './CounterSection.css';

const CounterItem = ({ icon, target, label, isVisible }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const duration = 2000; // 2 seconds animation
        const incrementTime = 20; // update every 20ms
        const totalSteps = duration / incrementTime;
        const stepValue = target / totalSteps;

        const timer = setInterval(() => {
            start += stepValue;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.ceil(start));
            }
        }, incrementTime);

        return () => clearInterval(timer);
    }, [isVisible, target]);

    return (
        <div className="counter-item">
            <div className="counter-icon">{icon}</div>
            <div className="counter-number">{count}</div>
            <div className="counter-label">{label}</div>
        </div>
    );
};

const CounterSection = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect(); // Only animate once
                }
            },
            { threshold: 0.3 } // Trigger when 30% visible
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const counters = [
        { id: 1, icon: <BsStar />, target: 168, label: 'Design' },
        { id: 2, icon: <BsSend />, target: 2590, label: 'Marketing' },
        { id: 3, icon: <BsHeart />, target: 347, label: 'Development' },
        { id: 4, icon: <BsSuitSpade />, target: 191, label: 'User Experience' },
    ];

    return (
        <section className="counter-section" ref={sectionRef}>
            <div className="counter-container">
                {counters.map((counter) => (
                    <CounterItem
                        key={counter.id}
                        icon={counter.icon}
                        target={counter.target}
                        label={counter.label}
                        isVisible={isVisible}
                    />
                ))}
            </div>
        </section>
    );
};

export default CounterSection;
