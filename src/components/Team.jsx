import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaGlobe } from 'react-icons/fa';
import team1 from '../assets/images/team1.png';
import team2 from '../assets/images/team2.png';
import team3 from '../assets/images/team3.png';
import team4 from '../assets/images/team4.png';
import './Team.css';

const teamMembers = [
    { id: 1, img: team1, name: "Jessica Doe", role: "Florist" },
    { id: 2, img: team2, name: "Michael Smith", role: "Event Planner" },
    { id: 3, img: team3, name: "Sarah Brown", role: "Designer" },
    { id: 4, img: team4, name: "David Wilson", role: "Photographer" },
];

const Team = () => {
    const [hoveredMemberId, setHoveredMemberId] = React.useState(null);

    return (
        <section className="team section container">
            <div className="text-center">
                <h2 className="section-title">Together We Create</h2>
                <p className="section-subtitle">Meet our talented team</p>
            </div>

            <div className="team-grid">
                {teamMembers.map(member => (
                    <div key={member.id} className="team-member">
                        <div className="team-img-wrapper">
                            <img src={member.img} alt={member.name} />
                            <div className="team-socials">
                                <a href="#"><FaFacebookF /></a>
                                <a href="#"><FaTwitter /></a>
                                <a href="#"><FaInstagram /></a>
                                <a href="#"><FaGlobe /></a>
                            </div>
                        </div>
                        <h4
                            className={`team-name ${hoveredMemberId === member.id ? 'show-contact' : ''}`}
                            onMouseEnter={() => setHoveredMemberId(member.id)}
                            onMouseLeave={() => setHoveredMemberId(null)}
                        >
                            {hoveredMemberId === member.id ? "Contact" : member.name}
                        </h4>
                        <p className="team-role">{member.role}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Team;
