import React from 'react';
import feature1 from '../assets/images/feature1.png';
import feature2 from '../assets/images/feature2.png';
import feature3 from '../assets/images/feature3.png';
import './KeyFeatures.css';

const features = [
    {
        id: 1,
        image: feature1,
        title: "Handmade",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit."
    },
    {
        id: 2,
        image: feature2,
        title: "Florals",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit."
    },
    {
        id: 3,
        image: feature3,
        title: "Decor",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit."
    }
];

const KeyFeatures = () => {
    return (
        <section className="key-features section container">
            <div className="features-grid">
                {features.map((feature) => (
                    <div key={feature.id} className="feature-item">
                        <div className="feature-img-wrapper">
                            <img src={feature.image} alt={feature.title} />
                        </div>
                        <h3 className="feature-title">{feature.title}</h3>
                        <p className="feature-desc">{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default KeyFeatures;
