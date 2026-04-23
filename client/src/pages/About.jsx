import { motion } from 'framer-motion';
import { GraduationCap, Award, Cpu, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="about-page">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h1 className="section-title">The Developer Behind the Code</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', marginBottom: '3rem', maxWidth: '800px' }}>
          I am Yashaswini, a technologist who belives in the power of optimized systems and human-centric design. 
          My expertise spans across full-stack development with a strong focus on cloud performance and distributed networking.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '4rem' }}>
          <div className="glass-card">
            <Cpu size={32} style={{ color: 'var(--accent)', marginBottom: '1.5rem' }} />
            <h3>Cloud Optimisation</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
              Specialized in AWS/Azure infrastructure, cost reduction strategies, and automated scaling.
            </p>
          </div>
          <div className="glass-card">
            <Globe size={32} style={{ color: 'var(--accent)', marginBottom: '1.5rem' }} />
            <h3>P2P Networking</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
              Building decentralized learning platforms that empower direct user-to-user knowledge transfer.
            </p>
          </div>
        </div>

        <section>
          <h2 style={{ marginBottom: '2rem' }}>Experience & Education</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="glass-card" style={{ padding: '1.5rem 2.5rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <GraduationCap size={24} color="var(--accent)" />
              <div>
                <h4 style={{ fontSize: '1.1rem' }}>Bachelor of Technology in CSE</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Specializing in Distributed Systems.</p>
              </div>
            </div>
            <div className="glass-card" style={{ padding: '1.5rem 2.5rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <Award size={24} color="var(--accent)" />
              <div>
                <h4 style={{ fontSize: '1.1rem' }}>Cloud Architecture Certified</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Focus on Infrastructure as Code (IaC).</p>
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
};

export default About;
