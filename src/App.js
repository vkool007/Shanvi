import { useState } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <a href="#home" className="logo">
            <span className="logo-icon">&#9883;</span>
            <div className="logo-text">
              <h1>Shanvi Clinic</h1>
              <span>Homeopathy Care</span>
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
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">Trusted Homeopathy Care</span>
            <h2>Dr. Vinay Kumar</h2>
            <h3>BHMS - Homeopathy Specialist</h3>
            <p>
              Welcome to Shanvi Clinic, where healing meets nature. Dr. Vinay Kumar
              brings years of expertise in homeopathic medicine, providing safe,
              gentle, and effective treatment for all diseases without side effects.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn-primary">Book Appointment</a>
              <a href="#services" className="btn-secondary">Our Services</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="doctor-card">
              <div className="doctor-avatar">
                <span role="img" aria-label="doctor">&#129490;</span>
              </div>
              <h3>Dr. Vinay Kumar</h3>
              <p className="degree">B.H.M.S.</p>
              <p className="speciality">Homeopathy Physician &amp; Surgeon</p>
              <div className="doctor-stats">
                <div className="stat">
                  <div className="number">10+</div>
                  <div className="label">Years Exp</div>
                </div>
                <div className="stat">
                  <div className="number">5000+</div>
                  <div className="label">Patients</div>
                </div>
                <div className="stat">
                  <div className="number">100%</div>
                  <div className="label">Natural</div>
                </div>
                <div className="stat">
                  <div className="number">All</div>
                  <div className="label">Diseases</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="section-header">
          <h2>About Dr. Vinay Kumar</h2>
          <p>Dedicated to holistic healing through the science of homeopathy</p>
          <div className="underline"></div>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p>
              Dr. Vinay Kumar is a highly qualified and experienced homeopathic
              physician holding a B.H.M.S. (Bachelor of Homeopathic Medicine and
              Surgery) degree. With a deep passion for natural healing, he has
              dedicated his career to providing effective homeopathic treatments
              for a wide range of diseases.
            </p>
            <p>
              At Shanvi Clinic, Dr. Vinay Kumar combines traditional homeopathic
              wisdom with modern diagnostic understanding to offer personalised
              treatment plans. His approach focuses on treating the root cause
              of diseases, not just the symptoms, ensuring long-lasting relief
              and improved quality of life for every patient.
            </p>
            <p>
              He believes in the principle of "treating the patient, not the
              disease" and takes time to understand each patient's unique
              constitution and health history for the most effective treatment.
            </p>
          </div>
          <div className="about-highlights">
            <div className="highlight-item">
              <span className="highlight-icon">&#127891;</span>
              <div>
                <h4>B.H.M.S. Qualified</h4>
                <p>Bachelor of Homeopathic Medicine and Surgery from a renowned university</p>
              </div>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">&#129657;</span>
              <div>
                <h4>Expert in All Diseases</h4>
                <p>Comprehensive treatment for acute, chronic, and lifestyle diseases</p>
              </div>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">&#128150;</span>
              <div>
                <h4>Patient-Centric Care</h4>
                <p>Personalised treatment plans tailored to individual needs</p>
              </div>
            </div>
            <div className="highlight-item">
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
      <section className="services" id="services">
        <div className="section-header">
          <h2>Our Specialities</h2>
          <p>Expert homeopathic treatment for a wide range of health conditions</p>
          <div className="underline"></div>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">&#129728;</div>
            <h3>Skin Diseases</h3>
            <p>Eczema, psoriasis, acne, fungal infections, vitiligo, urticaria, and all skin allergies</p>
          </div>
          <div className="service-card">
            <div className="service-icon">&#129729;</div>
            <h3>Respiratory Issues</h3>
            <p>Asthma, bronchitis, sinusitis, allergic rhinitis, chronic cough, and tonsillitis</p>
          </div>
          <div className="service-card">
            <div className="service-icon">&#128149;</div>
            <h3>Digestive Disorders</h3>
            <p>Acidity, IBS, constipation, piles, fissures, liver problems, and gastric issues</p>
          </div>
          <div className="service-card">
            <div className="service-icon">&#129516;</div>
            <h3>Joint &amp; Bone Pain</h3>
            <p>Arthritis, cervical spondylosis, sciatica, back pain, knee pain, and gout</p>
          </div>
          <div className="service-card">
            <div className="service-icon">&#129504;</div>
            <h3>Neurological Issues</h3>
            <p>Migraine, headaches, anxiety, depression, insomnia, and stress-related disorders</p>
          </div>
          <div className="service-card">
            <div className="service-icon">&#128118;</div>
            <h3>Child Health</h3>
            <p>Growth issues, recurrent infections, bedwetting, teething problems, and immunity boosting</p>
          </div>
          <div className="service-card">
            <div className="service-icon">&#128105;</div>
            <h3>Women's Health</h3>
            <p>PCOD/PCOS, menstrual disorders, thyroid issues, infertility, and hormonal imbalance</p>
          </div>
          <div className="service-card">
            <div className="service-icon">&#129658;</div>
            <h3>Kidney &amp; Urinary</h3>
            <p>Kidney stones, UTI, prostate issues, and other urinary tract disorders</p>
          </div>
          <div className="service-card">
            <div className="service-icon">&#128170;</div>
            <h3>General Wellness</h3>
            <p>Diabetes management, hypertension, obesity, hair fall, immunity boosting, and more</p>
          </div>
        </div>
      </section>

      {/* Why Homeopathy Section */}
      <section className="why-homeopathy">
        <div className="section-header">
          <h2>Why Choose Homeopathy?</h2>
          <p>A natural and holistic approach to healing</p>
          <div className="underline"></div>
        </div>
        <div className="why-grid">
          <div className="why-item">
            <div className="why-icon">&#127807;</div>
            <h3>No Side Effects</h3>
            <p>Homeopathic medicines are natural, safe, and free from harmful side effects</p>
          </div>
          <div className="why-item">
            <div className="why-icon">&#127919;</div>
            <h3>Treats Root Cause</h3>
            <p>Addresses the underlying cause of disease, not just symptoms</p>
          </div>
          <div className="why-item">
            <div className="why-icon">&#128106;</div>
            <h3>Safe for All Ages</h3>
            <p>Suitable for infants, children, adults, elderly, and pregnant women</p>
          </div>
          <div className="why-item">
            <div className="why-icon">&#128176;</div>
            <h3>Affordable</h3>
            <p>Cost-effective treatment that doesn't burn a hole in your pocket</p>
          </div>
        </div>
      </section>

      {/* Timings Section */}
      <section className="timings" id="timings">
        <div className="section-header">
          <h2>Clinic Timings</h2>
          <p>Visit us during the following hours</p>
          <div className="underline"></div>
        </div>
        <div className="timings-content">
          <table className="timing-table">
            <tbody>
              <tr>
                <td><span className="day-icon">&#128197;</span> Monday</td>
                <td>9:00 AM - 1:00 PM &amp; 5:00 PM - 9:00 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr>
                <td><span className="day-icon">&#128197;</span> Tuesday</td>
                <td>9:00 AM - 1:00 PM &amp; 5:00 PM - 9:00 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr>
                <td><span className="day-icon">&#128197;</span> Wednesday</td>
                <td>9:00 AM - 1:00 PM &amp; 5:00 PM - 9:00 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr>
                <td><span className="day-icon">&#128197;</span> Thursday</td>
                <td>9:00 AM - 1:00 PM &amp; 5:00 PM - 9:00 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr>
                <td><span className="day-icon">&#128197;</span> Friday</td>
                <td>9:00 AM - 1:00 PM &amp; 5:00 PM - 9:00 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr>
                <td><span className="day-icon">&#128197;</span> Saturday</td>
                <td>9:00 AM - 1:00 PM &amp; 5:00 PM - 9:00 PM</td>
                <td><span className="status-badge open">Open</span></td>
              </tr>
              <tr>
                <td><span className="day-icon">&#128197;</span> Sunday</td>
                <td>By Appointment Only</td>
                <td><span className="status-badge closed">Limited</span></td>
              </tr>
            </tbody>
          </table>
          <div className="timing-note">
            &#9888;&#65039; Emergency consultations available. Please call before visiting on Sundays.
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="section-header">
          <h2>Contact Us</h2>
          <p>Reach out to us for appointments and enquiries</p>
          <div className="underline"></div>
        </div>
        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon">&#128205;</div>
            <h3>Clinic Address</h3>
            <p>Shanvi Clinic<br />Near Main Road<br />Your City, State - PIN</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">&#128222;</div>
            <h3>Phone</h3>
            <p>
              <a href="tel:+919XXXXXXXXX">+91 9XXX XXX XXX</a>
            </p>
            <p style={{ fontSize: '0.85rem', color: '#888', marginTop: '8px' }}>
              Call for appointments
            </p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">&#128231;</div>
            <h3>Email</h3>
            <p>
              <a href="mailto:shanviclinic@gmail.com">shanviclinic@gmail.com</a>
            </p>
            <p style={{ fontSize: '0.85rem', color: '#888', marginTop: '8px' }}>
              For online consultations
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>&#9883; Shanvi Clinic</h3>
            <p>
              Your trusted destination for natural homeopathic healing.
              Dr. Vinay Kumar (BHMS) provides expert care for all diseases
              using safe and effective homeopathic remedies.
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
            <p>Morning: 9:00 AM - 1:00 PM</p>
            <p>Evening: 5:00 PM - 9:00 PM</p>
            <p style={{ marginTop: '8px' }}>Sunday: By Appointment Only</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Shanvi Clinic. All Rights Reserved. | Dr. Vinay Kumar (BHMS)</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
