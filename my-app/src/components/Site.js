import React from 'react';
import '../App.css';

const Site = () => {
  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Headquarters</p>
          <h2>Company Site</h2>
        </div>
        <span className="badge">Info</span>
      </div>

      <div className="info-grid">
        <div className="info-card">
          <h3>Address</h3>
          <p>123 Aurora Plaza, Suite 500</p>
          <p>San Francisco, CA 94107</p>
        </div>
        <div className="info-card">
          <h3>Contact</h3>
          <p>Phone: (415) 555-2189</p>
          <p>Email: hello@auroracrm.com</p>
        </div>
        <div className="info-card">
          <h3>Working Hours</h3>
          <p>Mon - Fri: 8:30 AM - 6:30 PM</p>
          <p>Sat: 9:00 AM - 1:00 PM</p>
          <p>Sun: Closed</p>
        </div>
      </div>

      <div className="map-frame">
        <iframe
          title="Company HQ Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019332197296!2d-122.39721892351691!3d37.78902717198598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064bfa0b501%3A0x4b3266a8ff610a73!2sSalesforce%20Tower!5e0!3m2!1sen!2sus!4v1702340279375!5m2!1sen!2sus"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};

export default Site;
