import { motion } from 'framer-motion';
import { ArrowRight, Terminal, User, Send, ChevronRight, Layers, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span style={{ color: 'var(--accent)', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>
          Welcome to my digital space
        </span>
        <h1 style={{ fontSize: '5rem', lineHeight: '1.1', margin: '1.5rem 0 2.5rem' }}>
          Crafting <span style={{ color: 'var(--accent)' }}>Elegant</span> <br />
          Technical Solutions.
        </h1>
        <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)', marginBottom: '3.5rem', maxWidth: '700px' }}>
          I am a specialized developer focused on high-performance cloud systems and intuitive peer-to-peer environments. 
        </p>

        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/projects" className="btn-primary">
            Explore My Work <ArrowRight size={20} />
          </Link>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ color: 'var(--text-muted)' }}><Terminal size={24} /></a>
            <a href="#" style={{ color: 'var(--text-muted)' }}><User size={24} /></a>
            <a href="#" style={{ color: 'var(--text-muted)' }}><Send size={24} /></a>
          </div>
        </div>
      </motion.section>

      <section style={{ marginTop: '8rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title">Core Focus</h2>
          <Link to="/about" style={{ color: 'var(--accent)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            About Me <ChevronRight size={18} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {[
            { title: 'Peer-to-Peer', icon: <Layers size={32} />, desc: 'Decentralized systems for seamless learning.' },
            { title: 'Cloud Mastery', icon: <Cpu size={32} />, desc: 'Optimizing infrastructure for maximum scale.' },
            { title: 'Logic & IQ', icon: <Terminal size={32} />, desc: 'Developing complex algorithmic experiences.' }
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="glass-card"
            >
              <div style={{ color: 'var(--accent)', marginBottom: '1.5rem' }}>{item.icon}</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
