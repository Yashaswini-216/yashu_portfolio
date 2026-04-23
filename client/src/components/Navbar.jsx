import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, User, Briefcase, Mail, Terminal, Globe, Send } from 'lucide-react';

const Navbar = () => {
  return (
    <aside className="sidebar">
      <div>
        {/* Profile / About Section in Header (Sidebar) */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '2rem',
            overflow: 'hidden',
            margin: '0 auto 1.5rem',
            border: '2px solid var(--accent)',
            boxShadow: '0 10px 30px rgba(99, 102, 241, 0.2)'
          }}>
            <img 
              src="/portrait.png" 
              alt="Yashaswini" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Yashaswini</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Software Developer & Cloud Architect</p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <a href="#" style={{ color: 'var(--text-muted)' }}><Terminal size={18} /></a>
            <a href="#" style={{ color: 'var(--text-muted)' }}><Globe size={18} /></a>
            <a href="#" style={{ color: 'var(--text-muted)' }}><Send size={18} /></a>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav>
          <ul className="nav-menu">
            <li className="nav-item">
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Home size={20} /> Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <User size={20} /> About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/projects" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Briefcase size={20} /> Projects
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Mail size={20} /> Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
        <p>&copy; 2026 Yashaswini</p>
        <p>Built with React & Passion</p>
      </div>
    </aside>
  );
};

export default Navbar;
