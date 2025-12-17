import React, { useState } from 'react';
import port1 from '../assets/images/port1.png';
import port2 from '../assets/images/port2.png';
import port3 from '../assets/images/port3.png';
import port4 from '../assets/images/port4.png';
// Reusing some for demo purposes to fill grid
import './Portfolio.css';

const portfolioItems = [
    { id: 1, img: port1, category: "Decoration" },
    { id: 2, img: port2, category: "Florals" },
    { id: 3, img: port3, category: "Concept" },
    { id: 4, img: port4, category: "Photography" },
    { id: 5, img: port2, category: "Florals" }, // Duplicates for grid
    { id: 6, img: port1, category: "Decoration" },
];

const Portfolio = () => {
    const [filter, setFilter] = useState('All');

    const filteredItems = filter === 'All'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === filter);

    const filters = ['All', 'Decoration', 'Florals', 'Concept', 'Photography'];

    return (
        <section className="portfolio section">
            <div className="container text-center">
                <h2 className="section-title">Our Portfolio</h2>
                <div className="portfolio-filters">
                    <ul>
                        {filters.map(f => (
                            <li
                                key={f}
                                className={filter === f ? 'active' : ''}
                                onClick={() => setFilter(f)}
                            >
                                {f}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="portfolio-grid">
                    {filteredItems.map(item => (
                        <div key={item.id} className="portfolio-item fade-in">
                            <img src={item.img} alt={item.category} />
                            <div className="portfolio-overlay">
                                <h4>{item.category}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
