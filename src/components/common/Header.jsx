// src/components/common/Header.jsx
import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../services/firebase';
import { signOut } from 'firebase/auth';
import { toast } from 'react-toastify';

const Header = () => {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (err) {
      toast.error('Logout failed');
    }
  };

  return (
    <Navbar 
      expand="lg" 
      bg="primary" 
      variant="dark" 
      className="shadow-sm"
      style={{ backgroundColor: '#0057a8' }} // Saylani blue
    >
      <Container>
        <Navbar.Brand as={Link} to="/dashboard" className="d-flex align-items-center">
          <img
            src="/assets/saylani-logo.png"  // adjust path if needed
            alt="Saylani Logo"
            style={{ height: '40px', marginRight: '12px' }}
          />
          <span className="fw-bold">Saylani Mass IT Hub</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {user ? (
              <>
                <Nav.Link as={Link} to="/dashboard" className="text-white">
                  Dashboard
                </Nav.Link>
                <Nav.Link as={Link} to="/lost-found" className="text-white">
                  Lost & Found
                </Nav.Link>
                <Nav.Link as={Link} to="/complaints" className="text-white">
                  Complaints
                </Nav.Link>
                <Nav.Link as={Link} to="/volunteer" className="text-white">
                  Volunteer
                </Nav.Link>
                <Nav.Item>
                  <Button 
                    variant="outline-light" 
                    size="sm" 
                    onClick={handleLogout}
                    className="ms-2"
                  >
                    Logout
                  </Button>
                </Nav.Item>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className="text-white">
                  Login
                </Nav.Link>
                <Nav.Item>
                  <Button 
                    as={Link} 
                    to="/signup" 
                    variant="success" 
                    size="sm" 
                    className="ms-2"
                    style={{ backgroundColor: '#66b032', borderColor: '#66b032' }}
                  >
                    Sign Up
                  </Button>
                </Nav.Item>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;







// src/components/common/Header.jsx
/*import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../services/firebase';
import { signOut } from 'firebase/auth';
import { toast } from 'react-toastify';

const Header = () => {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (err) {
      toast.error('Logout failed');
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: '#0057a8', color: 'white' }}
    >
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/dashboard">
          <img
            src="/assets/saylani-logo.png"  // adjust path if needed
            alt="Saylani Logo"
            style={{ height: '40px', marginRight: '12px' }}
          />
          <span className="fw-bold">Saylani Mass IT Hub</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/dashboard">
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/lost-found">
                    Lost & Found
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/complaints">
                    Complaints
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/volunteer">
                    Volunteer
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    className="nav-link btn btn-link text-white"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link text-white btn btn-sm"
                    style={{ backgroundColor: '#66b032', borderRadius: '6px' }}
                    to="/signup"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;*/