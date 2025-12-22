import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import KeyFeatures from './components/KeyFeatures';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import CounterSection from './components/CounterSection';
import SimpleCleanSection from './components/SimpleCleanSection';
import Team from './components/Team';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

const Home = () => (
  <>
    <Hero />
    <KeyFeatures />
    <CounterSection />
    <Portfolio />
    <Testimonials />
    <Team />
    <SimpleCleanSection />
    <Footer />
  </>
);

export default App;
