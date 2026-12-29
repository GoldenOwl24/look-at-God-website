
import './App.css';
import { useState } from 'react';
import OurStory from './Pages/OurStory';
import MissionVision from './Pages/MissionVision';
import Initiative from './Pages/Initiative';
import Contact from './Pages/Contact';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

if (currentPage === 'story') {
  return (
    <>
     <Navbar setCurrentPage={setCurrentPage} />

      <OurStory />
      <Footer />
    </>
  );
}
if (currentPage === 'story') {
  return (
    <>
      <Navbar setCurrentPage={setCurrentPage} />
      <OurStory />
      <Footer />
    </>
  );
}

if (currentPage === 'mission') {
  return (
    <>
      <Navbar setCurrentPage={setCurrentPage} />
      <MissionVision />
      <Footer />
    </>
  );
}
if (currentPage === 'initiative') {
  return (
    <>
      <Navbar setCurrentPage={setCurrentPage} />
      <Initiative />
      <Footer />
    </>
  );
}
if (currentPage === 'contact') {
  return (
    <>
      <Navbar setCurrentPage={setCurrentPage} />
      <Contact />
      <Footer />
    </>
  );
}
  return (
    <main>
      <Navbar setCurrentPage={setCurrentPage} />

      
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">A CHRIST-CENTRED INITIATIVE</p>

          <h1>
            There is more to life
            <br />
            than the battles we face.
          </h1>

          <p className="hero-description">
            We exist to encourage a different approach to accountability,
            spiritual growth and personal transformation.
            A journey grounded in grace, guided by truth and centred on Christ.
          </p>

          <div className="hero-actions">
            <a href="#about" className="primary-button">
              Discover our story
            </a>

            <a href="#mission" className="text-button">
              What we stand for →
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>GRACE FOR THE JOURNEY.</span>
          <span>GROWTH FOR THE LIFE AHEAD.</span>
        </div>
      </section>

      <section className="intro-section" id="about">
        <p className="eyebrow">WHY WE EXIST</p>

        <h2>
          People deserve more than a reminder of what
          they are trying to overcome.
        </h2>

        <p>
          They deserve encouragement, understanding, meaningful
          accountability and an opportunity to grow beyond their struggles.
          We believe that personal transformation is about more than
          what we leave behind. It is also about what we choose to live for.
        </p>
      </section>

      <section className="mission-section" id="mission">
        <p className="eyebrow">OUR PURPOSE</p>

        <h2>Our mission is bigger than an application.</h2>

        <p>
          To encourage and equip individuals to pursue freedom,
          accountability and spiritual growth through a Christ-centred
          approach grounded in grace, truth and love.
        </p>
      </section>

      <section className="values-section" id="values">
        <p className="eyebrow">WHAT GUIDES US</p>
        <h2>What we believe matters.</h2>

        <div className="values-grid">
          <article>
            <h3>Grace</h3>
            <p>People should never be defined solely by their struggles or failures.</p>
          </article>

          <article>
            <h3>Truth</h3>
            <p>Honest accountability and spiritual growth require truth.</p>
          </article>

          <article>
            <h3>Growth</h3>
            <p>Transformation is a journey, not a competition.</p>
          </article>

          <article>
            <h3>Accessibility</h3>
            <p>Meaningful support should not be reserved for those who can afford it.</p>
          </article>
        </div>
      </section>

      <section className="initiative-section" id="initiative">
        <p className="eyebrow">PUTTING OUR PURPOSE INTO PRACTICE</p>
        <h2>A mission expressed through action.</h2>
        <p>
          LOOK AT GOD is developing resources and experiences that
          encourage Scripture engagement, accountability and a deeper
          relationship with Christ.
        </p>
      </section>

      <footer id="contact">
        <h2>LOOK AT GOD.</h2>
        <p>Christ at the centre. Grace for the journey.</p>
        <p className="footer-small">
          © {new Date().getFullYear()} LOOK AT GOD. All rights reserved.
        </p>
      </footer>
    </main>
    
  );
}

export default App;
