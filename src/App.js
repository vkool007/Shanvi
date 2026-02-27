import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('section');
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <div className="App">
      {/* Floating Medical Particles */}
      <div className="medical-particles">
        <div className="particle particle-1">+</div>
        <div className="particle particle-2">+</div>
        <div className="particle particle-3">+</div>
        <div className="particle particle-4">+</div>
        <div className="particle particle-5">+</div>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <a href="#home" className="logo">
            <div className="logo-icon-wrapper">
              <svg className="vhc-logo" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2e7d32" />
                    <stop offset="100%" stopColor="#66bb6a" />
                  </linearGradient>
                </defs>
                <path d="M30 52 C30 52, 8 36, 8 22 C8 14, 14 8, 22 8 C26 8, 29 10, 30 13 C31 10, 34 8, 38 8 C46 8, 52 14, 52 22 C52 36, 30 52, 30 52Z" fill="url(#heartGrad)" opacity="0.9"/>
                <circle cx="22" cy="32" r="7" fill="none" stroke="white" strokeWidth="2"/>
                <path d="M18 32 L21 32 L22.5 28 L24 36 L25.5 32 L29 32" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <text x="35" y="38" fill="white" fontSize="11" fontWeight="bold" fontFamily="Inter, sans-serif">VHC</text>
              </svg>
            </div>
            <div className="logo-text">
              <h1>Dr. Vinay's Homoeopathic Clinic</h1>
              <span>Natural Healing, Lasting Wellness</span>
            </div>
          </a>
          <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
            <li><a href="#timings" onClick={() => setMenuOpen(false)}>Timings</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '\u2715' : '\u2630'}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={`hero ${isVisible['home'] ? 'animate-in' : ''}`} id="home">
        <div className="hero-bg-animation">
          <div className="pulse-ring pulse-ring-1"></div>
          <div className="pulse-ring pulse-ring-2"></div>
          <div className="pulse-ring pulse-ring-3"></div>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge animate-slide-in">
              <span className="badge-pulse"></span>
              Trusted Homoeopathic Care
            </span>
            <h2 className="animate-fade-up">Dr. Vinay Kumar</h2>
            <h3 className="animate-fade-up delay-1">B.H.M.S. - Homoeopathy Specialist</h3>
            <p className="animate-fade-up delay-2">
              Welcome to Dr. Vinay's Homoeopathic Clinic, where healing meets nature.
              Dr. Vinay Kumar brings years of expertise in homoeopathic medicine,
              providing safe, gentle, and effective treatment for all diseases
              without side effects.
            </p>
            <div className="hero-buttons animate-fade-up delay-3">
              <a href="tel:+918181960051" className="btn-primary">
                <span className="btn-icon">&#128222;</span> Call Now
              </a>
              <a href="#services" className="btn-secondary">Our Services</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="doctor-card animate-float">
              <div className="doctor-avatar">
                <div className="avatar-ring"></div>
                <img src="/doctor-photo.jpg" alt="Dr. Vinay Kumar" className="doctor-photo" />
              </div>
              <h3>Dr. Vinay Kumar</h3>
              <p className="degree">B.H.M.S.</p>
              <p className="speciality">Homoeopathy Physician &amp; Surgeon</p>
              <div className="doctor-stats">
                <div className="stat">
                  <div className="number counter-animate">10+</div>
                  <div className="label">Years Exp</div>
                </div>
                <div className="stat">
                  <div className="number counter-animate">5000+</div>
                  <div className="label">Patients</div>
                </div>
                <div className="stat">
                  <div className="number counter-animate">100%</div>
                  <div className="label">Natural</div>
                </div>
                <div className="stat">
                  <div className="number counter-animate">All</div>
                  <div className="label">Diseases</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Heartbeat Line */}
        <div className="heartbeat-line">
          <svg viewBox="0 0 1200 80" preserveAspectRatio="none">
            <path className="heartbeat-path" d="M0,40 L300,40 L330,40 L345,10 L360,70 L375,20 L390,55 L405,35 L420,40 L900,40 L930,40 L945,10 L960,70 L975,20 L990,55 L1005,35 L1020,40 L1200,40" fill="none" stroke="rgba(46,125,50,0.2)" strokeWidth="2"/>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className={`about ${isVisible['about'] ? 'animate-in' : ''}`} id="about">
        <div className="section-header">
          <h2>About Dr. Vinay Kumar</h2>
          <p>Dedicated to holistic healing through the science of homoeopathy</p>
          <div className="underline animate-expand"></div>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p>
              Dr. Vinay Kumar is a highly qualified and experienced homoeopathic
              physician holding a B.H.M.S. (Bachelor of Homoeopathic Medicine and
              Surgery) degree from Ghazipur Government Homoeopathic College.
              With a deep passion for natural healing, he has dedicated his career
              to providing effective homoeopathic treatments for a wide range of diseases.
            </p>
            <p>
              At Dr. Vinay's Homoeopathic Clinic, Dr. Vinay Kumar combines traditional
              homoeopathic wisdom with modern diagnostic understanding to offer
              personalised treatment plans. His approach focuses on treating the
              root cause of diseases, not just the symptoms, ensuring long-lasting
              relief and improved quality of life for every patient.
            </p>
            <p>
              He believes in the principle of "treating the patient, not the
              disease" and takes time to understand each patient's unique
              constitution and health history for the most effective treatment.
            </p>
          </div>
          <div className="about-highlights">
            <div className="highlight-item animate-slide-right">
              <span className="highlight-icon">&#127891;</span>
              <div>
                <h4>B.H.M.S. Qualified</h4>
                <p>Bachelor of Homoeopathic Medicine and Surgery from Ghazipur Government Homoeopathic College</p>
              </div>
            </div>
            <div className="highlight-item animate-slide-right delay-1">
              <span className="highlight-icon">&#129657;</span>
              <div>
                <h4>Expert in All Diseases</h4>
                <p>Comprehensive treatment for acute, chronic, and lifestyle diseases</p>
              </div>
            </div>
            <div className="highlight-item animate-slide-right delay-2">
              <span className="highlight-icon">&#128150;</span>
              <div>
                <h4>Patient-Centric Care</h4>
                <p>Personalised treatment plans tailored to individual needs</p>
              </div>
            </div>
            <div className="highlight-item animate-slide-right delay-3">
              <span className="highlight-icon">&#127793;</span>
              <div>
                <h4>100% Natural Treatment</h4>
                <p>Safe medicines with zero side effects for all age groups</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={`services ${isVisible['services'] ? 'animate-in' : ''}`} id="services">
        <div className="section-header">
          <h2>Our Specialities</h2>
          <p>Expert homoeopathic treatment for a wide range of health conditions</p>
          <div className="underline animate-expand"></div>
        </div>
        <div className="services-grid">
          <div className="service-card animate-card">
            <div className="service-icon">&#129728;</div>
            <h3>Skin Diseases</h3>
            <p>Eczema, psoriasis, acne, fungal infections, vitiligo, urticaria, and all skin allergies</p>
          </div>
          <div className="service-card animate-card">
            <div className="service-icon">&#129729;</div>
            <h3>Respiratory Issues</h3>
            <p>Asthma, bronchitis, sinusitis, allergic rhinitis, chronic cough, and tonsillitis</p>
          </div>
          <div className="service-card animate-card">
            <div className="service-icon">&#128149;</div>
            <h3>Digestive Disorders</h3>
            <p>Acidity, IBS, constipation, piles, fissures, liver problems, and gastric issues</p>
          </div>
          <div className="service-card animate-card">
            <div className="service-icon">&#129516;</div>
            <h3>Joint &amp; Bone Pain</h3>
            <p>Arthritis, cervical spondylosis, sciatica, back pain, knee pain, and gout</p>
          </div>
          <div className="service-card animate-card">
            <div className="service-icon">&#129504;</div>
            <h3>Neurological Issues</h3>
            <p>Migraine, headaches, anxiety, depression, insomnia, and stress-related disorders</p>
          </div>
          <div className="service-card animate-card">
            <div className="service-icon">&#128118;</div>
            <h3>Child Health</h3>
            <p>Growth issues, recurrent infections, bedwetting, teething problems, and immunity boosting</p>
          </div>
          <div className="service-card animate-card">
            <div className="service-icon">&#128105;</div>
            <h3>Women's Health</h3>
            <p>PCOD/PCOS, menstrual disorders, thyroid issues, infertility, and hormonal imbalance</p>
          </div>
          <div className="service-card animate-card">
            <div className="service-icon">&#129658;</div>
            <h3>Kidney &amp; Urinary</h3>
            <p>Kidney stones, UTI, prostate issues, and other urinary tract disorders</p>
          </div>
          <div className="service-card animate-card">
            <div className="service-icon">&#128170;</div>
            <h3>General Wellness</h3>
            <p>Diabetes management, hypertension, obesity, hair fall, immunity boosting, and more</p>
          </div>
        </div>
      </section>

      {/* Why Homeopathy Section */}
      <section className={`why-homeopathy ${isVisible['why-homeopathy'] ? 'animate-in' : ''}`} id="why-homeopathy">
        <div className="section-header">
          <h2>Why Choose Homoeopathy?</h2>
          <p>A natural and holistic approach to healing</p>
          <div className="underline animate-expand"></div>
        </div>
        <div className="why-grid">
          <div className="why-item animate-pop">
            <div className="why-icon-wrapper">
              <div className="why-icon">&#127807;</div>
            </div>
            <h3>No Side Effects</h3>
            <p>Homoeopathic medicines are natural, safe, and free from harmful side effects</p>
          </div>
          <div className="why-item animate-pop delay-1">
            <div className="why-icon-wrapper">
              <div className="why-icon">&#127919;</div>
            </div>
            <h3>Treats Root Cause</h3>
            <p>Addresses the underlying cause of disease, not just symptoms</p>
          </div>
          <div className="why-item animate-pop delay-2">
            <div className="why-icon-wrapper">
              <div className="why-icon">&#128106;</div>
            </div>
            <h3>Safe for All Ages</h3>
            <p>Suitable for infants, children, adults, elderly, and pregnant women</p>
          </div>
          <div className="why-item animate-pop delay-3">
            <div className="why-icon-wrapper">
              <div className="why-icon">&#128176;</div>
            </div>
            <h3>Affordable</h3>
            <p>Cost-effective treatment that doesn't burn a hole in your pocket</p>
          </div>
        </div>
      </section>

      {/* Timings Section */}
      <section className={`timings ${isVisible['timings'] ? 'animate-in' : ''}`} id="timings">
        <div className="section-header">
          <h2>Clinic Timings</h2>
          <p>Visit us during the following hours</p>
          <div className="underline animate-expand"></div>
        </div>
        <div className="timings-content">
          <table className="timing-table">
            <tbody>
              <tr className="animate-row">
                <td><span className="day-icon">&#128197;</span> Monday</td>
                <td>8:00 AM - 11:00 AM &amp; 5:30 PM - 8:30 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr className="animate-row">
                <td><span className="day-icon">&#128197;</span> Tuesday</td>
                <td>8:00 AM - 11:00 AM &amp; 5:30 PM - 8:30 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr className="animate-row">
                <td><span className="day-icon">&#128197;</span> Wednesday</td>
                <td>8:00 AM - 11:00 AM &amp; 5:30 PM - 8:30 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr className="animate-row">
                <td><span className="day-icon">&#128197;</span> Thursday</td>
                <td>8:00 AM - 11:00 AM &amp; 5:30 PM - 8:30 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr className="animate-row">
                <td><span className="day-icon">&#128197;</span> Friday</td>
                <td>8:00 AM - 11:00 AM &amp; 5:30 PM - 8:30 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr className="animate-row">
                <td><span className="day-icon">&#128197;</span> Saturday</td>
                <td>8:00 AM - 11:00 AM &amp; 5:30 PM - 8:30 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr className="animate-row">
                <td><span className="day-icon">&#128197;</span> Sunday</td>
                <td>Closed</td>
                <td><span className="status-badge closed">Closed</span></td>
              </tr>
            </tbody>
          </table>
          <div className="timing-note">
            &#9888;&#65039; For emergency consultations, please call <a href="tel:+918181960051">+91 81819 60051</a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className={`contact ${isVisible['contact'] ? 'animate-in' : ''}`} id="contact">
        <div className="section-header">
          <h2>Contact Us</h2>
          <p>Reach out to us for appointments and enquiries</p>
          <div className="underline animate-expand"></div>
        </div>
        <div className="contact-grid">
          <div className="contact-card animate-card">
            <div className="contact-icon">&#128205;</div>
            <h3>Clinic Address</h3>
            <p>Dr. Vinay's Homoeopathic Clinic<br />638/C-14/120, Main Road<br />Jai Vihar Colony, Shivaji Puram<br />Indira Nagar, Lucknow</p>
          </div>
          <div className="contact-card animate-card">
            <div className="contact-icon">&#128222;</div>
            <h3>Phone</h3>
            <p>
              <a href="tel:+918181960051">+91 81819 60051</a>
            </p>
            <p style={{ fontSize: '0.85rem', color: '#888', marginTop: '8px' }}>
              Call for appointments
            </p>
          </div>
          <div className="contact-card animate-card">
            <div className="contact-icon">&#128336;</div>
            <h3>Clinic Hours</h3>
            <p>
              Morning: 8:00 - 11:00 AM<br />
              Evening: 5:30 - 8:30 PM<br />
              <strong>Sunday Closed</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>
              <svg className="footer-logo" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" style={{ width: '24px', height: '24px', verticalAlign: 'middle', marginRight: '8px' }}>
                <path d="M15 26 C15 26, 4 18, 4 11 C4 7, 7 4, 11 4 C13 4, 14.5 5, 15 6.5 C15.5 5, 17 4, 19 4 C23 4, 26 7, 26 11 C26 18, 15 26, 15 26Z" fill="#66bb6a"/>
              </svg>
              Dr. Vinay's Homoeopathic Clinic
            </h3>
            <p>
              Your trusted destination for natural homoeopathic healing.
              Dr. Vinay Kumar (B.H.M.S.) provides expert care for all diseases
              using safe and effective homoeopathic remedies.
            </p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Doctor</a></li>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#timings">Clinic Timings</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Clinic Hours</h3>
            <p>Monday - Saturday</p>
            <p>Morning: 8:00 AM - 11:00 AM</p>
            <p>Evening: 5:30 PM - 8:30 PM</p>
            <p style={{ marginTop: '8px', fontWeight: '600' }}>Sunday: Closed</p>
          </div>
          <div className="footer-section">
            <h3>Location</h3>
            <p>638/C-14/120, Main Road</p>
            <p>Jai Vihar Colony, Shivaji Puram</p>
            <p>Indira Nagar, Lucknow</p>
            <p style={{ marginTop: '8px' }}>
              <a href="tel:+918181960051">+91 81819 60051</a>
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Dr. Vinay's Homoeopathic Clinic. All Rights Reserved. | Dr. Vinay Kumar (B.H.M.S.)</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
