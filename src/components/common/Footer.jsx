// src/components/common/Footer.jsx
import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer 
      className="bg-light border-top mt-auto py-4"
      style={{ 
        backgroundColor: '#f8f9fa', 
        borderTop: '1px solid #dee2e6',
        color: '#0057a8'
      }}
    >
      <Container className="text-center">
        <p className="mb-1 fw-medium">
          © {new Date().getFullYear()} Saylani Mass IT Hub • Powered by Saylani Welfare
        </p>
        <small style={{ color: '#66b032' }}>
          Made with dedication for campus community
        </small>
      </Container>
    </footer>
  );
};

export default Footer;






// src/components/common/Footer.jsx
/*import React from 'react';

const Footer = () => {
  return (
    <footer
      className="text-center py-4 mt-auto"
      style={{
        backgroundColor: '#f8f9fa',
        borderTop: '1px solid #dee2e6',
        color: '#0057a8',
      }}
    >
      <div className="container">
        <p className="mb-1">
          © {new Date().getFullYear()} Saylani Mass IT Hub • Powered by Saylani Welfare
        </p>
        <small style={{ color: '#66b032' }}>
          Made with dedication for campus community
        </small>
      </div>
    </footer>
  );
};

export default Footer;*/